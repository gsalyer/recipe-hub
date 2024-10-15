import { Router } from "express";
import { getAllRecipes } from "@controllers/recipe_controllers";
const router = Router();
const {searchRecipe} = require("../controllers/recipe_controller");

router.get("/", getAllRecipes);

router.post('/searchResults', searchRecipe)

module.exports = router;


