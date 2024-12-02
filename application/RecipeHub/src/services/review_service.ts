import { AppDataSource } from "@config/data_source";
import { Recipe } from "@entities/recipe_entity";
import { Review } from "@entities/review_entity";
import { User } from "@entities/user_entity";
import type { ReviewCreateData } from "@interfaces/review_interface";

const recipeRepository = AppDataSource.getRepository(Recipe);
const reviewRepository = AppDataSource.getRepository(Review);
const userRepository = AppDataSource.getRepository(User);

export const create = async (
  data: ReviewCreateData,
): Promise<Review | null> => {
  const { recipeId, userId } = data;

  const recipeFromId = await recipeRepository.findOneBy({ id: recipeId });
  const userFromId = await userRepository.findOneBy({ id: userId });
  if (recipeFromId === null || userFromId === null) {
    return null;
  }

  const review: Review = reviewRepository.create(data);
  review.date = new Date();
  review.recipe = recipeFromId;
  review.user = userFromId;

  await reviewRepository.save(review);

  return review;
};

export const getReviewsFromRecipe = async (recipeEntity : Recipe): Promise<Review[]> => {
  const reviews = await reviewRepository.find({
    where: {
      recipe: recipeEntity
    }
  })
  return reviews;
}
