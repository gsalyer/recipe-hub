import { AppDataSource } from "../config/data_source";
import { Recipe } from "../entities/Recipe";

//Handles Database Logic concerning a Recipe
interface DynamicObject {
  [index: string]: Function;
}

export const RecipeModel: DynamicObject = {};

//TODO: Implement Ranking Algorithm for Recipes
RecipeModel.rank = async function () {};

//TODO: Implement Search Algorithm for Recipes
RecipeModel.search = async function () {};
