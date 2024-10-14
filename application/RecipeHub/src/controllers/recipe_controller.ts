import { Request, Response, NextFunction } from "express";

export const getAllRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
    try {
        res.send("All recipes");
    } catch (err) {
        next(err);
    }
};
