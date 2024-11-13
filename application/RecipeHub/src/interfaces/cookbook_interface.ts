// TODO
export interface CookbookData {
  id: number;
  name: string;
  // recipes: RecipeData;
}

// type CookbookPartialData = Partial<CookbookData>;

export type CookbookCreateData = Omit<CookbookData, "id">;
