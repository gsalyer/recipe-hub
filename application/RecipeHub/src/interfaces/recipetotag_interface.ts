import type { RecipeData } from "./recipe_interface";
import type { TagData } from "./tag_interface";

export interface RecipeToTagData {
  id: number;
  recipeId: number;
  tagId: number;
}

export interface RecipeToTagAllData extends RecipeToTagData {
  recipe: RecipeData;
  tag: TagData;
}
// type RecipeToTagPartialData = Partial<RecipeToTagAllData>;
