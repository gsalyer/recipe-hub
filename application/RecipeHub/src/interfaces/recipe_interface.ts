export interface RecipeData {
  id: number;
  name: string;
  instructions: string;
  ingredientList: string;
  difficultyRating: string;
  image: string;
  starRating: number;
  date: Date;
}

// type RecipePartialData = Partial<RecipeData>;

export type RecipeCreateData = Omit<RecipeData, "id" | "starRating" | "date">;