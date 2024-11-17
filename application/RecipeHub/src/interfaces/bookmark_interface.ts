import type { RecipeData } from "./recipe_interface";
import type { UserData } from "./user_interface";

export interface BookmarkData {
  id: number;
  date: Date;
}

export interface BookmarkAllData extends BookmarkData {
  recipe: RecipeData;
  user: UserData;
}
// type BookmarkPartialData = Partial<BookmarkAllData>;