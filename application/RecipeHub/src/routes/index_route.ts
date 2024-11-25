import { Router } from "express";
import * as IndexController from "@controllers/index_controller";

export const router = Router();

router.get("/", IndexController.index);
router.get("/about", IndexController.about);
router.get("/login", IndexController.login);
router.get("/registration", IndexController.registration);
router.get("/recipes", IndexController.recipes);
router.get("/createRecipe", IndexController.createRecipe);
router.get("/cookbooks", IndexController.cookbooks);
