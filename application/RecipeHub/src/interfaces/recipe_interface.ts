import type { BookmarkData } from "./bookmark_interface";
import type { IngredientData } from "./ingredient_interface";
import type { InstructionData } from "./instruction_interface";
import type { RecipeToCookbookData } from "./recipetocookbook_interface";
import type { RecipeToTagData } from "./recipetotag_interface";
import type { ReviewData } from "./review_interface";
import type { UserData } from "./user_interface";

export interface RecipeData {
  id: number;
  name: string;
  difficultyRating: string;
  starRating: number;
  date: Date;
  thumbnail: string;
}

export interface RecipeAllData extends RecipeData {
  ingredients: IngredientData[];
  instructions: InstructionData[];
  reviews: ReviewData[];
  recipeToTags: RecipeToTagData[];
  recipeToCookbooks: RecipeToCookbookData[];
  bookmarks: BookmarkData[];
  user: UserData;
}
// type RecipePartialData = Partial<RecipeAllData>;

export type RecipeCreateData = Pick<
  RecipeAllData,
  | "name"
  | "difficultyRating"
  | "thumbnail"
  | "ingredients"
  | "instructions"
  | "recipeToTags"
  | "recipeToCookbooks"
>;

export type RecipeEditData = Pick<
  RecipeAllData,
  | "id"
  | "name"
  | "difficultyRating"
  | "thumbnail"
  | "ingredients"
  | "instructions"
  | "recipeToTags"
  | "recipeToCookbooks"
>;
