import * as RecipeController from "@controllers/recipe_controller";
import { validateBody } from "@middleware/validation";
import { Router } from "express";

export const router = Router();

// Recipe routes
router.get("/", RecipeController.getAllRecipes); // TODO: Differentiate from home page
router.get("/:id(\\d+)", RecipeController.getRecipeByID);
router.get("/search", RecipeController.searchRecipes);

router.post("/create", /*validateBody,*/ RecipeController.createRecipe);
router.post("/review", validateBody, RecipeController.reviewRecipe); // TODO: Proper reviews
