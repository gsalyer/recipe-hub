import { Router } from "express";
import * as IndexController from "@controllers/index_controller";
import * as CookbookController from "@controllers/cookbook_controller";
import { Index } from "typeorm";

export const router = Router();

router.get("/", IndexController.index);
router.get("/about", IndexController.about);
router.get("/login", IndexController.login);
router.get("/registration", IndexController.registration);

//new additions
router.get("/mycookbooks", CookbookController.getCookbooksByUser ,IndexController.myCookbooks);
router.get("/cookbook", IndexController.cookbook);
router.get("/createCookbook", IndexController.createCookbook);
router.get("/recipe", IndexController.recipe);
router.get("/createRecipe", IndexController.createRecipe);
router.get("/bookmarks", IndexController.bookmarks);
router.get("/terms", IndexController.terms);


router.get("/recipes", IndexController.recipes);
router.get("/cookbooks", IndexController.cookbooks);
