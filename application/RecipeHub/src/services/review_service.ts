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
  const { recipe, user } = data;

  const recipeFromId = await recipeRepository.findOneBy({ id: recipe.id });
  const userFromId = await userRepository.findOneBy({ id: user.id });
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
