import { Router } from "express";
const router = Router();
import { getAllRecipes } from '../controllers/recipe_controller';
import { testMiddleware } from '../middleware/example_middleware';

router.get("/", testMiddleware, getAllRecipes);

module.exports = router;