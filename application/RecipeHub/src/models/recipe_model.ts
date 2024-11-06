import { AppDataSource } from "../config/data_source";
import { Recipe } from "@entities/recipe_entity";
import { Like } from "typeorm";

//Handles Database Logic concerning a Recipe
interface DynamicObject{
    [index: string] : Function;
}

export const RecipeModel : DynamicObject = {};

//TODO: Implement Ranking Algorithm for Recipes
RecipeModel.rank = async function(recipes : Recipe[]){

    // for (let recipe of recipes){
    //     console.log(recipe.starRating);
    // }

    //sort these based off of star rating (DESC order)
    return recipes.sort((a, b) => {
        return b.starRating - a.starRating;
    })
}

//TODO: Implement Search Algorithm for Recipes
RecipeModel.search = async function(searchStr : string){

    let tokens = searchStr.split(" ");
    let recipes : Recipe[] = [];
    const recipeRepository = await AppDataSource.getRepository(Recipe);

    console.log(tokens) 

    //Search on each token
    //THIS ALGORITHM MAY BE VULNERABLE TO SQL-INJECTION, BUT IT'LL DO FOR NOW!!
    for (let token of tokens){
        let result : Recipe[] = await recipeRepository.find({
            where : [{name: Like(`%${token}%`)},
            {ingredientList: Like(`%${token}%`)},
            {instructions: Like(`%${token}%`)}]
        });
        recipes = recipes.concat(result);
    } //LETS GOOOOOOO

    //Remove duplicates
    // go through each user
    // if the recipeID doesn't exist in filtered
    // add that recipe
    // otherwise dont add that recipe

    //console.log(recipes)

    let filteredRecipes : Recipe[] = [];
    for (let recipe of recipes){
        if(!filteredRecipes.find((fRecipe) => {
            return fRecipe.recipeID == recipe.recipeID;
        })){
            filteredRecipes.push(recipe);
        }
    }

    console.log(filteredRecipes);
    return filteredRecipes;
}