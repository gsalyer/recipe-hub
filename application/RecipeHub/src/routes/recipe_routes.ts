import { Router } from "express";
const router = Router();
import { getAllRecipes } from '../controllers/recipe_controllers';

router.get("/", getAllRecipes);

module.exports = router;