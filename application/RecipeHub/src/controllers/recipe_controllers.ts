import { Request, Response, NextFunction } from "express";
import { RecipeModel } from "../services/recipe_service";
import { ReviewModel } from "../services/review_service";
import { Recipe } from "../entities/recipe_entity";

//THIS CONTROLLER MAY BE FIRED OFF FROM THE SEARCH BAR
export const getAllRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    let searchStr = "";
    let isRanked = false;
    if(req.body.searchStr){ searchStr = req.body.searchStr; } //comes from search bar
    if(req.body.isRanked){ isRanked = true;} //comes from checkbox data
    const retrievedRecipes = await RecipeModel.getRecipeUserData(searchStr, isRanked);
    if (typeof retrievedRecipes === "undefined") {
      console.log("found nothing");
    }
    res.locals.recipes = retrievedRecipes;
    //console.log(res.locals.recipes);
    res.render("index", { title: "Rendered" });
  } catch (err) {
    next(err);
  }
};

//THIS CONTROLLER IS CURRENTLY NOT BEING UTILIZED
export const searchRecipe = async (req: Request,res: Response,next: NextFunction) => {
  try {
      const searchStr = req.body.searchStr;
      let results : Recipe[] = await RecipeModel.search(searchStr);

      //ranked search option
      if (req.body.rankSearch == "true"){
          results = await RecipeModel.rank(results);
          console.log("sorting results");
      }

      console.log(results);
      res.send(results);
  } catch (err) {
      next(err);
  }
}

//RATING SYSTEM FOR RECIPES CONTROLLER
export const rateRecipe = async (req: Request,res: Response,next: NextFunction) => {
  // const rid = req.body.rid;
  // const rating = req.body.rating;
  console.log(req.body);


  const result = await ReviewModel.addReview(req.body.rid, req.body.rating);
  const updated = await RecipeModel.recalculateRating(req.body.rid);
  console.log("Added Review: " + result);
  console.log("Recalculated: " + updated)
  res.redirect('/');
}

//TEST CONTROLLER
export const test = async (req: Request,res: Response,next: NextFunction) => {
  // const rid = req.body.rid;
  // const rating = req.body.rating;
  let searchStr = "";
  let isRanked = false;

  if(req.body.searchStr){
    searchStr = req.body.searchStr;
  }

  if(req.body.isRanked){ //checkbox has been checked
    isRanked = true;
  }

  const result = await RecipeModel.getRecipeUserData(searchStr, isRanked)
  res.send(result);
}
