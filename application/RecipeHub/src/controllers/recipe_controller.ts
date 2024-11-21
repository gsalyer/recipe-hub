import type { Recipe } from "@entities/recipe_entity";
import type { RecipeCreateData } from "@interfaces/recipe_interface";
import type { ReviewCreateData } from "@interfaces/review_interface";
import * as RecipeService from "@services/recipe_service";
import * as ReviewService from "@services/review_service";
import { HttpError } from "@utils/http_error";
import type { NextFunction, Request, Response } from "express";
import { constants as HTTP_CONST } from "http2";

// Sort by highest star rating
const sortDesc = (a: Recipe, b: Recipe): number => {
  return b.starRating - a.starRating;
};

export const getAllRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      query: { sort },
    } = req;
    const recipes = await RecipeService.getAll();
    if (recipes.length === 0) {
      console.log("No recipes found");
    }
    res.locals.recipes = sort === "desc" ? recipes.sort(sortDesc) : recipes;
    //console.log(res.locals.recipes);
    res.render("index");
  } catch (err) {
    next(err);
  }
};

export const getRecipeByID = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      params: { id },
    } = req;
    const recipe: Recipe | null = await RecipeService.getByID(+id);
    if (recipe === null) {
      throw new HttpError(HTTP_CONST.HTTP_STATUS_NOT_FOUND);
    }
    res.locals.recipe = recipe;
    res.render("recipe");
  } catch (err) {
    next(err);
  }
};

export const searchRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    let {
      query: { q, sort },
    } = req;
    if (typeof q !== "string") {
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }
    // TODO: Properly pre-process search string
    q = q.trim();
    const recipes: Recipe[] = await RecipeService.search(q);
    res.sendStatus(HTTP_CONST.HTTP_STATUS_OK);
    if (recipes.length === 0) {
      // TODO: Better redirect, respond with suggestions
      console.log("No recipes found");
      req.session.save(() => {
        res.redirect("/");
      });
    } else {
      res.locals.recipes = sort === "desc" ? recipes.sort(sortDesc) : recipes;
      res.render("index");
    }
  } catch (err) {
    next(err);
  }
};

// TOOD: Better reviews
export const reviewRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const data: ReviewCreateData = req.body as ReviewCreateData;
  try {
    const review = await ReviewService.create(data);
    if (review === null) {
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }
    res.sendStatus(HTTP_CONST.HTTP_STATUS_OK);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

/*
Incoming Data: userID, recipeName, difficultyRating
, thumbnail, ingredients[{ingredient, quantity, unit}, ...],
 instructions[{instruction, image (optional)} , ...], tags[{string}, ...]
*/
/*
1st step: create the bare minimum recipe entity, need to process the thumbnail with a library.
2nd step: create the ingredients, grab the recipeID from before
 iterate and parse the array for {ingredient name, quantity, unit name}


*/
export const createRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const data: RecipeCreateData = req.body as RecipeCreateData;
  try {
    console.log(req.body);
    console.log(req.files);
    console.log(req.files["thumbnail"][0].path);
    if(req.files != null){
      //how tf do i fix this error in the conditional, typescript is complaining here
      if(req.files["thumbnail"][0] !== undefined){
        data.thumbnail = req.files["thumbnail"][0].path //set the thumbnail path
      }
    }



    const recipe = await RecipeService.create(data);
    res.sendStatus(HTTP_CONST.HTTP_STATUS_CREATED);
    //TODO: below route doesn't exist yet
    //res.redirect("/recipe/" + recipe.id);
  } catch (err) {
    next(err);
  }
};
