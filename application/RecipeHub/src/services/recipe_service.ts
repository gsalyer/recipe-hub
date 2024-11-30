import { AppDataSource } from "@config/data_source";
import { Recipe } from "@entities/recipe_entity";
import type { Review } from "@entities/review_entity";
import type { RecipeCreateData } from "@interfaces/recipe_interface";
import { Like } from "typeorm";

const repository = AppDataSource.getRepository(Recipe);

function calculateAverageRating(reviews: Review[]): number {
  let sum = 0;
  for (const review of reviews) {
    sum += review.starRating;
  }
  return Math.round((sum / reviews.length) * 100) / 100;
}

export const getAll = async (): Promise<Recipe[]> => {
  const recipes: Recipe[] = await repository.find();

  return recipes;
};

export const getByID = async (id: number): Promise<Recipe | null> => {
  const recipe: Recipe | null = await repository.findOneBy({
    id,
  });
  if (recipe !== null) {
    // TODO: We don't need to calculate this every time
    recipe.starRating = calculateAverageRating(recipe.reviews);
  }

  return recipe;
};

export const search = async (searchStr: string): Promise<Recipe[]> => {
  console.log("Given searchstring: " + searchStr);
  const recipes: Recipe[] = await repository.findBy({
     name: Like(`%${searchStr}%`)
    }
    // { ingredients: Like(`%${searchStr}%`) }, FIXME
  );
  console.log(recipes);
  return recipes;
};

export const create = async (data: RecipeCreateData): Promise<Recipe> => {
  const recipe: Recipe = repository.create(data);
  recipe.date = new Date();
  recipe.starRating = 0;
  await repository.save(recipe);

  return recipe;
};
