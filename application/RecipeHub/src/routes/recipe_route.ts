import { Router } from "express";
import {
  getAllRecipes,
  searchRecipe,
  test,
  rateRecipe,
} from "../controllers/recipe_controller";
const router = Router();
// const {searchRecipe, test, rateRecipe} = require("../controllers/recipe_controllers");

router.get("/", getAllRecipes);

router.post("/searchResults", getAllRecipes); // TODO: Change to GET eventually

router.post("/rateRecipe", rateRecipe);

router.get("/test", test);

module.exports = router;
