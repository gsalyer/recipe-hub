import { Request, Response, NextFunction } from "express";
import { RecipeService } from "../services/recipe_service";
import { ReviewService } from "../services/review_service";
import { Recipe } from "../entities/recipe_entity";

export const getAllRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    //const recipeList = await RecipeService.getAll();
    let searchStr = "";
    let isRanked = false;
    if (req.body.searchStr) {
      searchStr = req.body.searchStr;
    } //string from search bar
    if (req.body.isRanked) {
      isRanked = true;
    } //checkbox for ranked search
    const recipeList = await RecipeService.getRecipeUserData(
      searchStr,
      isRanked
    );
    if (recipeList.length == 0) {
      console.log("No recipes found");
    }
    res.locals.recipes = recipeList;
    //console.log(res.locals.recipes);
    res.render("index", { title: "Rendered" });
  } catch (err) {
    next(err);
  }
};

export const getAllRecipesSorted = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const isSorted = true;
    const recipeList = await RecipeService.getAll(isSorted);
    if (recipeList.length == 0) {
      console.log("No recipes found");
    }
    res.locals.recipes = recipeList;
    //console.log(res.locals.recipes);
    res.render("index", { title: "Rendered" });
  } catch (err) {
    next(err);
  }
};

export const searchRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const searchStr = req.body.searchStr;
    let results: Recipe[] = await RecipeService.search(searchStr);

    //ranked search option
    if (req.body.rankSearch == "true") {
      results = await RecipeService.rank(results);
      console.log("Sorting results");
    }

    console.log(results);
    res.send(results);
  } catch (err) {
    next(err);
  }
};

export const rateRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // const rid = req.body.rid;
  // const rating = req.body.rating;
  console.log(req.body);

  const result = await ReviewService.addReview(req.body.rid, req.body.rating);
  const updated = await RecipeService.recalculateRating(req.body.rid);
  console.log("Added Review: " + result);
  console.log("Recalculated: " + updated);
  res.redirect("/");
};

//TEST CONTROLLER
export const test = async (req: Request, res: Response, next: NextFunction) => {
  // const rid = req.body.rid;
  // const rating = req.body.rating;
  let result = await ReviewService.addReview(req.body.rid, req.body.rating);
  const updated = await RecipeService.recalculateRating(req.body.rid);
  console.log("Added Review: " + result);
  console.log("Recalculated: " + updated);
  let searchStr = "";
  let isRanked = false;

  if (req.body.searchStr) {
    searchStr = req.body.searchStr;
  }

  if (req.body.isRanked) {
    //checkbox has been checked
    isRanked = true;
  }

  result = await RecipeService.getRecipeUserData(searchStr, isRanked);
  res.send(result);
};
