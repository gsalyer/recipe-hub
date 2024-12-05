// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", function () {
    // Containers and Add Buttons
    var ingredientsContainer = document.getElementById("ingredients-container");
    var addIngredientButton = document.getElementById("add-ingredient-btn");
    var instructionsContainer = document.getElementById("instructions-container");
    var addInstructionButton = document.getElementById("add-instruction-btn");
    var tagsContainer = document.getElementById("tags-container");
    var addTagButton = document.getElementById("add-tag-btn");
    var contributorsContainer = document.getElementById("contributors-container");
    var addContributorButton = document.getElementById("add-contributor-btn");
    /**
     * Function to dynamically add a new input field
     * @param container - The container element where the new input field will be appended
     * @param placeholder - The placeholder text for the input field
     */
    function addInputField(container, placeholder, fieldname) {
        var newInputField = document.createElement("div");
        newInputField.classList.add("dynamic-input");
        newInputField.innerHTML = "\n            <input type=\"text\" class=\"form-input\" name=\"".concat(fieldname, "\" placeholder=\"").concat(placeholder, "\" />\n            <button type=\"button\" class=\"remove-btn\">Remove</button>\n        ");
        // Add the new input field to the container
        container.appendChild(newInputField);
        // Attach a click event to the remove button
        var removeButton = newInputField.querySelector(".remove-btn");
        removeButton.addEventListener("click", function () {
            container.removeChild(newInputField);
        });
    }
    // Add Ingredient
    addIngredientButton.addEventListener("click", function () {
        addInputField(ingredientsContainer, "E.g., 1 cup of sugar", "ingredients[]");
    });
    // Add Instruction
    addInstructionButton.addEventListener("click", function () {
        addInputField(instructionsContainer, "E.g., Preheat oven to 350°F", "instructions[]");
    });
    // Add Tag
    addTagButton.addEventListener("click", function () {
        addInputField(tagsContainer, "E.g., dessert, easy, family", "tags[]");
    });
    // Add Contributor
    addContributorButton.addEventListener("click", function () {
        addInputField(contributorsContainer, "E.g., Grandma, John Doe", "contributors[]");
    });
});
