//import { none, None } from "@sapphire/framework";
import { AppDataSource } from "../config/data_source";
import { Recipe } from "../entities/recipe_entity";
import { Review } from "../entities/review_entity";
import { RegisteredUser } from "../entities/user_entity";
import { UserModel } from "./user_services";
import { Like } from 'typeorm';

//Handles Database Logic concerning a Recipe
interface DynamicObject {
  [index: string]: Function;
}

export const RecipeModel: DynamicObject = {};

//TODO: Implement Ranking Algorithm for Recipes
RecipeModel.rank = async function (recipes : Recipe[]) {
  //sort these based off of star rating (DESC order)
  return recipes.sort((a, b) => {
    return b.starRating - a.starRating;
})
};

//TODO: Implement Search Algorithm for Recipes
RecipeModel.search = async function (searchStr : string, appendUserOption : boolean) {
  
  let tokens = searchStr.split(" ");
  // let tokens =  typeof(searchStr) === "string" ? searchStr.split(" ") :  console.log('Finding all'); 
  let recipes : Recipe[] = [];
  const recipeRepository = await AppDataSource.getRepository(Recipe);

  console.log(tokens) 

  //Search on each token
  //THIS ALGORITHM MAY BE VULNERABLE TO SQL-INJECTION, BUT IT'LL DO FOR NOW!!
  if(appendUserOption == false){
    for (let token of tokens){
      let result : Recipe[] = await recipeRepository.find({
          where : [{name: Like(`%${token}%`)},
          {ingredientList: Like(`%${token}%`)},
          {instructions: Like(`%${token}%`)}]
      });
      recipes = recipes.concat(result);
    }
  }
  else{
    for (let token of tokens){
      let result : Recipe[] = await recipeRepository.find({
          relations : {
            user : true
          },
          where : [{name: Like(`%${token}%`)},
          {ingredientList: Like(`%${token}%`)},
          {instructions: Like(`%${token}%`)}]
      });
      recipes = recipes.concat(result);
    }
  }

  //Remove duplicates
  // go through each recipe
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
};

//TODO: Join Recipes with RegisteredUser Table
RecipeModel.getRecipeUserData = async function(searchStr : string, isRanked : string){
  //grab the recipes
  //grab the users for each recipe
  //join the two tables together
  //return an array of RecipeUserData

  //find a way to use search and rank in here
  // let recipeUserData : Recipe[] = await AppDataSource.getRepository(Recipe)
  // .find({
  //   relations : {
  //     user : true
  //   }
  // })

  let recipeUserData : Recipe[] = await RecipeModel.search(searchStr, true);

  for (let recipe of recipeUserData){
    console.log(recipe.user)
  }

  if (isRanked){
    recipeUserData = await RecipeModel.rank(recipeUserData);
  }

  //truncate sensitive details
  for (let entity of recipeUserData){
    entity.starRating = Math.round(entity.starRating * 100)/100;
    entity.user.password = "";
    entity.user.email = "";
  }
  // console.log(recipes);
  return recipeUserData;
}

RecipeModel.recalculateRating = async function(rid : number){
  //grab all reviews referencing the recipe of this rid
  const recipeRepository = await AppDataSource.getRepository(Recipe)
  const referencedRecipe = await recipeRepository.findOne({
    where : {recipeID : rid}
  });

  if(!referencedRecipe){
    console.log(`[recalculateRating()] Recipe with ID ${rid} doesn't exist`)
    return false;
  }

  const reviewArray : Review[] = await AppDataSource.getRepository(Review).find({
    where : {recipe : referencedRecipe}
  })

  //calculate average
  let average : number = 0;
  for (let review of reviewArray){
    average += review.starRating;
  }
  average = average / reviewArray.length;
  average = Math.round(average * 100)/100;

  referencedRecipe.starRating = average;

  //update recipe's star rating
  recipeRepository.save(referencedRecipe);
  console.log(`Recalculated star rating for Recipe ${rid}`);
  return true;
}
