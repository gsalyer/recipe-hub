document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById('registrationForm');
    const emailInput = document.getElementById('email') as HTMLInputElement;
    const passwordInput = document.getElementById('password') as HTMLInputElement;
    const confirmPasswordInput = document.getElementById('confirmPassword') as HTMLInputElement;
    const emailError = document.getElementById('emailError') as HTMLInputElement;
    const passwordError = document.getElementById('passwordError') as HTMLInputElement;
    const confirmPasswordError = document.getElementById('confirmPasswordError') as HTMLInputElement;

    if (form) {
        form.addEventListener('submit', function (event) {
            let isValid = true;

            // Email validation regex
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Password validation regexes
            const lengthPattern = /.{8,}/; // At least 8 characters
            const numberPattern = /\d/; // At least one number
            const specialCharPattern = /[!@#$%^&*(),.?":{}|<>]/; // At least one special character

            // Validate email
            if (!emailPattern.test(emailInput.value)) {
                emailError.style.display = 'block';
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }

            // Validate password (length, number, special character)
            if (!lengthPattern.test(passwordInput.value)) {
                passwordError.textContent = 'Password must be at least 8 characters long.';
                passwordError.style.display = 'block';
                isValid = false;
            } else if (!numberPattern.test(passwordInput.value)) {
                passwordError.textContent = 'Password must contain at least one number.';
                passwordError.style.display = 'block';
                isValid = false;
            } else if (!specialCharPattern.test(passwordInput.value)) {
                passwordError.textContent = 'Password must contain at least one special character.';
                passwordError.style.display = 'block';
                isValid = false;
            } else {
                passwordError.style.display = 'none';
            }

            // Check if passwords match
            if (passwordInput.value !== confirmPasswordInput.value) {
                confirmPasswordError.style.display = 'block';
                isValid = false;
            } else {
                confirmPasswordError.style.display = 'none';
            }

            // If not valid, prevent form submission
            if (!isValid) {
                event.preventDefault(); // Prevent form submission if validation fails
            }
        });
    }
});
