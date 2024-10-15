import { Request, Response, NextFunction } from "express";
import { RecipeModel } from "../models/recipe_model";
import { Recipe } from "../models/entities/Recipe";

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