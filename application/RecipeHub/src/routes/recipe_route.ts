import * as RecipeController from "@controllers/recipe_controller";
import { setIsLogged } from "@middleware/auth";
import { validateBody } from "@middleware/validation";
import { Router } from "express";
import multer from "multer";
import path from "path";
export const router = Router();

//multer config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './src/public/images/uploads');
    },
    filename: (req, file, cb) => {
        console.log(file);
         //should make every image have a unique name, even if uploaded as an array
        cb(null, Date.now() +  path.extname(file.originalname));
    }
});
const upload = multer({
    storage : storage,
    fileFilter: (req, file, cb) => {
        const [,fileExt] = file.mimetype.split('/');
        if (fileExt === "jpeg" || fileExt === "jpg" || fileExt === "png") {
            cb(null, true);
        }
        else {
            cb(null, false);
        }
    },
})

// Recipe routes
router.get("/", RecipeController.getAllRecipes); // TODO: Differentiate from home page
router.get("/:id(\\d+)", setIsLogged, RecipeController.getRecipeByID);
router.get("/search", setIsLogged, RecipeController.searchRecipes);

/**
 * name: string
 * difficultyRating: string
 * ingredients: [{name, quantity, unit},...]
 * instructions: [{text, image}]
 * thumbnail : image
 */
router.post("/create", /*validateBody,*/ upload.fields([{name: 'instructionsImage'} ,{name: 'thumbnail'}]), RecipeController.createRecipe);
router.post("/delete", RecipeController.deleteRecipe);
router.post("/review", /*validateBody,*/ RecipeController.reviewRecipe); // TODO: Proper reviews


router.post("/bookmark", RecipeController.bookmarkARecipe);
router.post("/unbookmark", RecipeController.unBookmarkARecipe);
router.get("/bookmarkedRecipes", RecipeController.getBookmarkedRecipes);

/**
 * Fetch API for editing a recipe.
 * Fields to edit:
 * Recipe Name {PUT}
 * Difficulty Rating {PUT}
 * Ingredients {PUT, POST, DELETE}
 * Instructions {PUT, POST, DELETE}
 * Tags {POST, DELETE}
 * Thumbnail {PUT, POST, DELETE}
 * 
 * Pros: Each route is a lot simpler to implement.
 * Cons: More routes for each field.
 */

/**
 * Overwrite method: Delete Data and Create New Information
 * On Edit Form Submission -> Clear existing data on DB {name, difficultyRating, Ingredients, Instructions, Tags, Thumbnail}
 * -> Create New Entities based on Edit Form Information
 * -> Done
 * 
 * Pros: Just one route needed, send all the edit form data in the request body.
 * Cons: DB Intensive
 */

//Overwrite Route - Edit Form Submission
router.post("/editSubmit", upload.fields([{name: 'instructionsImage'} ,{name: 'thumbnail'}]), RecipeController.editRecipe);