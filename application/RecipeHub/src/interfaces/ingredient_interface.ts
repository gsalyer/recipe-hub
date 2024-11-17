import type { NutritionData } from "./nutrition_interface";
import type { RecipeData } from "./recipe_interface";

export interface IngredientData {
  id: number;
  name: string;
  quantity: number;
  unit: string;
}

export interface IngredientAllData extends IngredientData {
  recipe: RecipeData;
  nutritions: NutritionData[];
}
// type IngredientPartialData = Partial<IngredientAllData>;
