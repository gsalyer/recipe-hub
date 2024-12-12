import { AppDataSource } from "@config/data_source";
import { Recipe } from "@entities/recipe_entity";
import type { Review } from "@entities/review_entity";
import type { RecipeCreateData } from "@interfaces/recipe_interface";
import { Like } from "typeorm";
import { getByID as getUserByID} from "./user_service";
import { User } from "@entities/user_entity";
import { RecipeToTag } from "@entities/recipetotag_entity";
import { recipe } from "@controllers/index_controller";
import { Ingredient } from "@entities/ingredient_entity";

const repository = AppDataSource.getRepository(Recipe);
const recipeTagRepo = AppDataSource.getRepository(RecipeToTag);
const ingredientRepo = AppDataSource.getRepository(Ingredient);

export function calculateAverageRating(reviews: Review[]): number {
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

export const getTop5Recipes = async (): Promise<Recipe[]> => {
  const recipes : Recipe[] = await repository.find({
    order: {
      starRating : "DESC"
    },
    take: 5,
  })
  return recipes;
}

export const getByID = async (id: number): Promise<Recipe | null> => {
  const recipe: Recipe | null = await repository.findOneBy({
    id,
  });
  if (recipe !== null) {
    // TODO: We don't need to calculate this every time
    //recipe.starRating = calculateAverageRating(recipe.reviews);
  }

  return recipe;
};

export const search = async (searchStr: string): Promise<Recipe[]> => {
  console.log("Given searchstring: " + searchStr);
  const recipes: Recipe[] = await repository.find({
     where: {
      name: Like(`%${searchStr}%`)
    },
     relations: {
      user: true
     }
    }
    // { ingredients: Like(`%${searchStr}%`) }, FIXME
  );
  console.log(recipes);
  return recipes;
};

export const searchByTag = async (searchStr: string): Promise<Recipe[]> => {
  const recipesToTags: RecipeToTag[] = await recipeTagRepo.find({
    relations : {
      tag: true,
      recipe: true
    },
    where : {
      tag : {
        tag : Like(`%${searchStr}`)
      }
    }
  })

  //console.log(recipesToTags);

  const recipes : Recipe[] = [];

  for (const element of recipesToTags) {
    recipes.push(element.recipe);
  }

  return recipes;
}

export const searchByIngredient = async (searchStr: string): Promise<Recipe[]> => {
  const ingredientsToRecipe : Ingredient[] = await ingredientRepo.find({
    relations: {
      recipe : true
    },
    where : {
      name : Like(`%${searchStr}%`)
    }
  })

  const recipes: Recipe[] = [];

  for (const element of ingredientsToRecipe){
    recipes.push(element.recipe);
  }

  return recipes;
}

export const searchByDifficulty = async (searchStr: string): Promise<Recipe[]> => {
  const recipes: Recipe[] = await repository.find({
    where: {
      difficultyRating : Like(`%${searchStr}%`)
    }
  })

  return recipes;
}

//Checks to see if the given recipe belongs to a user
export const isOwner = async (userId : number, recipeId : number): Promise<boolean> => {
  const recipe = await repository.findOne({
    relations : {
      user : true
    },
    where : {
      id : recipeId
    }
  })

  if(recipe === null){
    return false;
  }
  
  if(recipe.user.id === userId){
    return true;
  }
  else{
    return false;
  }
}


export const deleteRecipe = async (id: number): Promise<boolean> => {
  const result = await repository.delete(id);
  if (result.affected === 0){
    return false;
  }
  return true;
}

export const updateRecipe = async (recipe : Recipe) : Promise<Recipe> => {
  return await repository.save(recipe);
}