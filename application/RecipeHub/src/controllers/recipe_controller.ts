import { Request, Response, NextFunction } from "express";
import { RecipeModel } from "../models/recipe_model";

export const searchRecipe = async (req: Request,res: Response,next: NextFunction) => {
    try {
        const searchStr = req.body.searchStr;
        const results = await RecipeModel.search(searchStr);
        console.log(results);
        res.send(results);
    } catch (err) {
        next(err);
    }
}