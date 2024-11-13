// import * as cookbookSchemas from "@schemas/cookbook_schema";
import * as recipeSchemas from "@schemas/recipe_schema";
// import * as reviewSchemas from "@schemas/review_schema";
import * as userSchemas from "@schemas/user_schema";

// Destructure each schemas object, add to array, and export
const schemas = [
  // ...Object.values(cookbookSchemas),
  ...Object.values(recipeSchemas),
  // ...Object.values(reviewSchemas),
  ...Object.values(userSchemas),
];

export default schemas;