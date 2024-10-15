import { AppDataSource } from "../config/data_source";
import { Recipe } from "../entities/recipe_entity";

//Handles Database Logic concerning a Recipe
interface DynamicObject {
  [index: string]: Function;
}

export const RecipeModel: DynamicObject = {};

//TODO: Implement Ranking Algorithm for Recipes
RecipeModel.rank = async function () {};

//TODO: Implement Search Algorithm for Recipes
RecipeModel.search = async function () {
  // TODO: REMOVE BEFORE MERGE
  let recipes = await AppDataSource.manager.query(
    "SELECT * FROM recipehubdb.recipe"
  );

  // Appending usernames to JSON to mimic left join that will be present eventually placed in search
  const testRecipes = recipes.map((element: object) => ({
    ...element,
    username: "testname",
  }));

  return testRecipes;
};
