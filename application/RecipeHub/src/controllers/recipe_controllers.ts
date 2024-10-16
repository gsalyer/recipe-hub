import { Request, Response, NextFunction } from "express";
import { RecipeModel } from "../services/recipe_service";
import { Recipe } from "../entities/recipe_entity";

export const getAllRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const retrievedRecipes = await RecipeModel.search();
    if (typeof retrievedRecipes === "undefined") {
      console.log("found nothing");
    }
    res.locals.recipes = retrievedRecipes;
    console.log(res.locals.recipes);
    res.render("index", { title: "Rendered" });
  } catch (err) {
    next(err);
  }
};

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

export const testJoin = async (req: Request,res: Response,next: NextFunction) => {
  const result = await RecipeModel.getRecipeUserData();
  console.log(result);
  res.send(result);
}
