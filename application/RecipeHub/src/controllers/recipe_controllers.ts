import { Request, Response, NextFunction } from "express";
import { RecipeModel } from "../services/recipe_service";

export const getAllRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
    try {
        const retrievedRecipes = await RecipeModel.search();
        if (typeof(retrievedRecipes) === "undefined") {console.log('found nothing');}
        res.locals.recipes = retrievedRecipes;
        console.log(res.locals.recipes);
        res.render('index', {title: 'Rendered'});
    } catch (err) {
        next(err);
    }
};
