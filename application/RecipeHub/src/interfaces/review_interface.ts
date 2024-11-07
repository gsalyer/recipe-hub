export interface ReviewData {
  id: number;
  text: string;
  date: Date;
  starRating: number;
  recipeId?: number;
}

// type ReviewPartialData = Partial<ReviewData>;

export type ReviewCreateData = Omit<ReviewData, "id" | "date"> &
  Pick<Required<ReviewData>, "recipeId">;
