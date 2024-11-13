import { AppDataSource } from "@config/data_source";
import { Recipe } from "@entities/recipe_entity";
import { Review } from "@entities/review_entity";
import type { ReviewCreateData } from "@interfaces/review_interface";

const recipeRepository = AppDataSource.getRepository(Recipe);
const reviewRepository = AppDataSource.getRepository(Review);

export const addReview = async (
  data: ReviewCreateData,
): Promise<Review | null> => {
  const { recipeId, starRating } = data;
  const recipe = await recipeRepository.findOneBy({
    id: recipeId,
  });

  if (recipe === null) {
    return null;
  }

  const review: Review = new Review();

  review.text = "hi mom";
  review.date = new Date();
  review.starRating = starRating;
  review.recipe = recipe;

  await reviewRepository.save(review);

  return review;
};
