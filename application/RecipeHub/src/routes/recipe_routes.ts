import { Router } from "express";
import { getAllRecipes } from "../controllers/recipe_controllers";
const router = Router();
const {searchRecipe, testJoin} = require("../controllers/recipe_controllers");

router.get("/", getAllRecipes);

router.post('/searchResults', searchRecipe)

router.get("/test", testJoin);

module.exports = router;


