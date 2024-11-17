import type { RecipeData } from "./recipe_interface";
import type { UserData } from "./user_interface";

export interface ReviewData {
  id: number;
  text: string;
  date: Date;
  starRating: number;
}

export interface ReviewAllData extends ReviewData {
  recipe: RecipeData;
  user: UserData;
}
// type ReviewPartialData = Partial<ReviewAllData>;

export type ReviewCreateData = Pick<ReviewData, "text" | "starRating"> & {
  recipeId: RecipeData["id"];
  userId: UserData["id"];
};
