import { Router } from "express";
import * as IndexController from "@controllers/index_controller";
import * as CookbookController from "@controllers/cookbook_controller";
import { Index } from "typeorm";
import { getAuth, setIsLogged } from "@middleware/auth";

export const router = Router();

router.get("/", setIsLogged, IndexController.index);
router.get("/about", setIsLogged, IndexController.about);
router.get("/login", setIsLogged, IndexController.login);
router.get("/registration", setIsLogged, IndexController.registration);

//new additions
router.get("/mycookbooks", setIsLogged, CookbookController.getCookbooksByUser, IndexController.myCookbooks);
router.get("/cookbook", IndexController.cookbook); //Don't know if this will be used
router.get("/createCookbook", getAuth,setIsLogged, IndexController.createCookbook); //Protected
router.get("/recipe", IndexController.recipe); //Don't know if this will be used
router.get("/createRecipe", setIsLogged, IndexController.createRecipe);
router.get("/bookmarks", setIsLogged, IndexController.bookmarks); //Protected
router.get("/terms", setIsLogged, IndexController.terms);


router.get("/recipes", IndexController.recipes); //Don't know if this will be used
router.get("/cookbooks", IndexController.cookbooks); //Don't know if this will be used
