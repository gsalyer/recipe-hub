import type { IngredientData } from "./ingredient_interface";

export interface NutritionData {
  id: number;
  name: string;
  quantity: number;
  units: string;
}

export interface NutritionAllData extends NutritionData {
  ingredient: IngredientData;
}
// type NutritionPartialData = Partial<NutritionAllData>;
