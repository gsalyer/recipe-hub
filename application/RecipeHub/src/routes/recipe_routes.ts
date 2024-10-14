import {Router} from 'express'

const {searchRecipe} = require("../controllers/recipe_controller");

const router = Router();

router.post('/searchResults', searchRecipe)



module.exports = router;


