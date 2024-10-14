import { Router } from "express";
const router = Router();
import { getAllRecipes } from '../controllers/recipe_controller';

router.get("/", getAllRecipes);

module.exports = router;