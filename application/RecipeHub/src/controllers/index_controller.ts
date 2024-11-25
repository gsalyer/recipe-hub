import type { NextFunction, Request, Response } from "express";

export const index = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  res.render("index", { title: "Recipe Hub" });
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
    res.render("login", { title: "Recipe Hub" });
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
    res.render("registration", { title: "Recipe Hub" });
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

export const createRecipe = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    res.render("createRecipe", { title: "Recipe Hub" });
  } catch (err) {
    next(err);
  }
};