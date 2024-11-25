import * as RecipeController from "@controllers/recipe_controller";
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
        const fileExt = file.mimetype.split('/')[1];
        if (fileExt == "jpeg" || fileExt == "jpg" || fileExt == "png") {
            cb(null, true);
        }
        else {
            cb(null, false);
        }
    },
})

// Recipe routes
router.get("/", RecipeController.getAllRecipes); // TODO: Differentiate from home page
router.get("/:id(\\d+)", RecipeController.getRecipeByID);
router.get("/search", RecipeController.searchRecipes);

/**
 * name: string
 * difficultyRating: string
 * ingredients: [{name, quantity, unit},...]
 * instructions: [{text, image}]
 * thumbnail : image
 * 
 */
router.post("/create", /*validateBody,*/ upload.fields([{name: 'instructionsImage'} ,{name: 'thumbnail'}]), RecipeController.createRecipe);
router.get("/delete", RecipeController.deleteRecipe);
router.post("/review", validateBody, RecipeController.reviewRecipe); // TODO: Proper reviews


router.post("/bookmark", RecipeController.bookmarkARecipe);
router.post("/unbookmark", RecipeController.unBookmarkARecipe);
router.get("/bookmarkedRecipes", RecipeController.getBookmarkedRecipes);
