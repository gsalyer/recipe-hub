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
    console.log("Enter SearchRecipes");
    let {
      query: { q, sort },
    } = req;
    console.log(req.query);
    if (typeof q !== "string") {
      console.log("Bad Request");
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }
    // TODO: Properly pre-process search string
    q = q.trim();
    console.log(q);
    const recipes: Recipe[] = await RecipeService.search(q);
    console.log(recipes);
    //res.sendStatus(HTTP_CONST.HTTP_STATUS_OK);

    // if (recipes.length === 0) {
    //   // TODO: Better redirect, respond with suggestions
    //   console.log("No recipes found");
    //   req.session.save(() => {
    //     res.render("searchresults");
    //   });
    // } else {

      res.locals.recipes = sort === "desc" ? recipes.sort(sortDesc) : recipes;

      res.render("searchresults", {/**css : ['styles.css']*/});
    //}
  } catch (err) {
    console.log("Error was encountered");
    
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

export const createRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const data: RecipeCreateData = req.body as RecipeCreateData;
  try {
    const recipe = await RecipeService.create(data);
    res.sendStatus(HTTP_CONST.HTTP_STATUS_CREATED);
    res.redirect("/recipe/" + recipe.id);
  } catch (err) {
    next(err);
  }
};
