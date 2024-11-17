import type { CookbookData } from "./cookbook_interface";
import type { RecipeData } from "./recipe_interface";

export interface RecipeToCookbookData {
  id: number;
  recipeId: number;
  cookbookId: number;
}

export interface RecipeToCookbookAllData extends RecipeToCookbookData {
  recipe: RecipeData;
  cookbook: CookbookData;
}
// type RecipeToCookbookPartialData = Partial<RecipeToCookbookAllData>;
