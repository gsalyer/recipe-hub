import type { RecipeData } from "./recipe_interface";

export interface InstructionData {
  id: number;
  instructions: string;
  image: string;
  steps: number;
}

export interface InstructionAllData extends InstructionData {
  recipe: RecipeData;
}
// type InstructionPartialData = Partial<InstructionAllData>;
