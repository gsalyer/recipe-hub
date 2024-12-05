// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
    // Containers and Add Buttons
    const ingredientsContainer = document.getElementById("ingredients-container") as HTMLElement;
    const addIngredientButton = document.getElementById("add-ingredient-btn") as HTMLButtonElement;

    const instructionsContainer = document.getElementById("instructions-container") as HTMLElement;
    const addInstructionButton = document.getElementById("add-instruction-btn") as HTMLButtonElement;

    const tagsContainer = document.getElementById("tags-container") as HTMLElement;
    const addTagButton = document.getElementById("add-tag-btn") as HTMLButtonElement;

    const contributorsContainer = document.getElementById("contributors-container") as HTMLElement;
    const addContributorButton = document.getElementById("add-contributor-btn") as HTMLButtonElement;

    /**
     * Function to dynamically add a new input field
     * @param container - The container element where the new input field will be appended
     * @param placeholder - The placeholder text for the input field
     */
    function addInputField(container: HTMLElement, placeholder: string, fieldname: string): void {
        const newInputField = document.createElement("div");
        newInputField.classList.add("dynamic-input");

        newInputField.innerHTML = `
            <input type="text" class="form-input" name="${fieldname}" placeholder="${placeholder}" />
            <button type="button" class="remove-btn">Remove</button>
        `;

        // Add the new input field to the container
        container.appendChild(newInputField);

        // Attach a click event to the remove button
        const removeButton = newInputField.querySelector(".remove-btn") as HTMLButtonElement;
        removeButton.addEventListener("click", () => {
            container.removeChild(newInputField);
        });
    }

    // Add Ingredient
    addIngredientButton.addEventListener("click", () => {
        addInputField(ingredientsContainer, "E.g., 1 cup of sugar", "ingredients[]");
    });

    // Add Instruction
    addInstructionButton.addEventListener("click", () => {
        addInputField(instructionsContainer, "E.g., Preheat oven to 350°F", "instructions[]");
    });

    // Add Tag
    addTagButton.addEventListener("click", () => {
        addInputField(tagsContainer, "E.g., dessert, easy, family", "tags[]");
    });

    // Add Contributor
    addContributorButton.addEventListener("click", () => {
        addInputField(contributorsContainer, "E.g., Grandma, John Doe", "contributors[]");
    });
});
