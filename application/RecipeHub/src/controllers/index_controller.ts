import type { NextFunction, Request, Response } from "express";
import * as RecipeService from "@services/recipe_service"

export const index = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  res.locals.recipes = await RecipeService.getTop5Recipes();
  console.log(res.locals.recipes);
  res.render("home", { title: "Recipe Hub" ,css: ["globalstyles.css", "navbarStyle.css", "styles.css"]});
};

export const about = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    res.render("about", { title: "Recipe Hub" });
  } catch (err) {
    next(err);
  }
};

export const login = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    res.render("login", { title: "Recipe Hub" , css: ["globalstyles.css", "navbarStyle.css", "styles.css"]});
  } catch (err) {
    next(err);
  }
};

export const registration = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    res.render("registration", { title: "Recipe Hub" ,css: ["globalstyles.css", "navbarStyle.css", "styles.css"]});
  } catch (err) {
    next(err);
  }
};

export const myCookbooks = (req: Request, res: Response, next: NextFunction): void => {
  try {
    res.render("mycookbooks", { title: "Recipe Hub" ,css: ["styles.css"]});
  } catch (err) {
    next(err);
  }
};

export const bookmarks = (req: Request, res: Response, next: NextFunction): void => {
  try {
    res.render("bookmarks", { title: "Recipe Hub" ,css: ["globalstyles.css", "navbarStyle.css", "styles.css"]});
  } catch (err) {
    next(err);
  }
};

export const cookbook = (req: Request, res: Response, next: NextFunction): void => {
  try {
    res.render("recipesInCookbook", { title: "Recipe Hub" ,css: ["globalstyles.css", "navbarStyle.css", "styles.css"]});
  } catch (err) {
    next(err);
  }
};

export const createCookbook = (req: Request, res: Response, next: NextFunction): void => {
  try {
    res.render("createCookbook", { title: "Recipe Hub" ,css: ["globalstyles.css", "navbarStyle.css", "styles.css"]});
  } catch (err) {
    next(err);
  }
};

export const recipe = (req: Request, res: Response, next: NextFunction): void => {
  try {
    res.render("recipe", { title: "Recipe Hub" ,css: ["globalstyles.css", "navbarStyle.css", "styles.css"]});
  } catch (err) {
    next(err);
  }
};

export const createRecipe = (req: Request, res: Response, next: NextFunction): void => {
  try {
    res.render("createRecipe", { title: "Recipe Hub" ,css: ["globalstyles.css", "navbarStyle.css", "styles.css"]});
  } catch (err) {
    next(err);
  }
};

export const recipes = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    res.render("recipes", { title: "Recipe Hub" });
  } catch (err) {
    next(err);
  }
};

export const terms = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    res.render("terms", { title: "Recipe Hub", css: ["styles.css"] });
  } catch (err) {
    next(err);
  }
};


export const cookbooks = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    res.render("cookbooks", { title: "Recipe Hub" });
  } catch (err) {
    next(err);
  }
};