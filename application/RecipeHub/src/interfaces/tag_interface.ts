import type { RecipeToTagData } from "./recipetotag_interface";

export interface TagData {
  id: number;
  tag: string;
  count: number;
}

export interface TagAllData extends TagData {
  recipeToTags: RecipeToTagData[];
}
// type TagPartialData = Partial<TagAllData>;
