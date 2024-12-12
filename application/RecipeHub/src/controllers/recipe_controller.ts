import type { Recipe } from "@entities/recipe_entity";
import type { IngredientData } from "@interfaces/ingredient_interface";
import type { RecipeCreateData, RecipeData, RecipeEditData } from "@interfaces/recipe_interface";
import type { ReviewCreateData } from "@interfaces/review_interface";
import * as CookbookService from "@services/cookbook_service";
import * as RecipeService from "@services/recipe_service";
import * as ReviewService from "@services/review_service";
import * as IngredientService from "@services/ingredient_service";
import * as InstructionService from "@services/instruction_service";
import * as TagService from "@services/tag_service";
import * as BookmarkService from "@services/bookmark_service";
import { HttpError } from "@utils/http_error";
import type { NextFunction, Request, Response } from "express";
import { constants as HTTP_CONST } from "http2";
import type { InstructionData } from "@interfaces/instruction_interface";
import type { TagData } from "@interfaces/tag_interface";
import type { Instruction } from "@entities/instruction_entity";
import { RecipeToTag } from "@entities/recipetotag_entity";
import type { Review } from "@entities/review_entity";
import type { Tag } from "@entities/tag_entity";
import type { Ingredient } from "@entities/ingredient_entity";
import type { BookmarkAllData } from "@interfaces/bookmark_interface";
import { User } from "@entities/user_entity";
import { getByID } from "@services/user_service";
import { Cookbook } from "@entities/cookbook_entity";

// Sort by highest star rating
const sortDesc = (a: Recipe, b: Recipe): number => {
  return b.starRating - a.starRating;
};

export const getAllRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      query: { sort },
    } = req;
    const recipes = await RecipeService.getAll();
    if (recipes.length === 0) {
      console.log("No recipes found");
    }
    res.locals.recipes = sort === "desc" ? recipes.sort(sortDesc) : recipes;
    console.log(res.locals.recipes);
    res.render("index");
  } catch (err) {
    next(err);
  }
};

export const getRecipeByID = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      params: { id },
    } = req;
    const recipe: Recipe | null = await RecipeService.getByID(+id);
    if (recipe === null) {
      throw new HttpError(HTTP_CONST.HTTP_STATUS_NOT_FOUND);
    }
    console.log(recipe);
    const instructions: Instruction[] = await InstructionService.getInstructionsFromRecipe(recipe);
    console.log(instructions);
    const ingredients: Ingredient[] = await IngredientService.getIngredientsFromRecipe(recipe);
    console.log(ingredients);
    const tags: Tag[] = await TagService.getTagsFromRecipe(recipe);
    console.log(tags);
    const reviews: Review[] = await ReviewService.getReviewsFromRecipe(recipe);
    console.log(reviews);

    res.render("recipe", {
      recipe,
      instructions,
      ingredients,
      tags,
      reviews,
      css: ["styles.css"], // Include specific CSS for the recipe page
    });
  } catch (err) {
    next(err);
  }
};

export const searchRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    console.log("Enter SearchRecipes");
    let {
      query: { q, tag, ingredient, difficultyRating, sort },
    } = req;
    console.log(req.query);
    if (typeof q !== "string") {
      console.log("Bad Request");
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }
    // TODO: Properly pre-process search string
    q = q.trim();
    console.log(q);


    // Various Search Options
    let recipes: Recipe[] = await RecipeService.search(q);
    if(tag !== undefined){
      console.log("searching by tag");
      recipes = recipes.concat(await RecipeService.searchByTag(q));
    }
    if(ingredient !== undefined){
      recipes = recipes.concat(await RecipeService.searchByIngredient(q));
    }
    if(difficultyRating !== undefined){
      recipes = recipes.concat(await RecipeService.searchByDifficulty(q));
    }

    //Removes duplicate recipes by id
    recipes = recipes.filter((recipe, index, array) =>
      array.findIndex(item => JSON.stringify(item.id) === JSON.stringify(recipe.id)) === index
    );

    //Sort by star rating
    if(sort !== undefined){
      recipes.sort(sortDesc)
    }

    console.log(recipes)
    const cookbooks: Cookbook[] = await CookbookService.search(q);

    res.locals.recipes = sort === "desc" ? recipes.sort(sortDesc) : recipes;
    res.locals.cookbooks = cookbooks;
    res.locals.query = q;
    console.log("Recipes");
    console.log(res.locals.recipes);
    console.log("Cookbooks");
    console.log(res.locals.cookbooks);
    res.locals.message = "Search has been successful!";

    res.render("searchresults", {css: ["styles.css"]});
  } catch (err) {
    console.log("Error was encountered");
    next(err);
  }
};

// TOOD: Better reviews
export const reviewRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const data: ReviewCreateData = req.body as ReviewCreateData;
  try {
    const review = await ReviewService.create(data);
    if (review === null) {
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }
    res.sendStatus(HTTP_CONST.HTTP_STATUS_OK);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

/*
Incoming Data: userID, recipeName, difficultyRating
, thumbnail, ingredients[{ingredient, quantity, unit}, ...],
 instructions[{instruction, image (optional)} , ...], tags[{string}, ...]
*/
/*
1st step: create the bare minimum recipe entity, need to process the thumbnail with a library.
2nd step: create the ingredients, grab the recipeID from before
 iterate and parse the array for {ingredient name, quantity, unit name}
3rd step: create the instructions
*/

//FIXME: THIS FUNCTION HAS BEEN ALTERED TO WORK WITH FRONTEND FORM FOR BETA PROTOTYPE
export const createRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const data: RecipeCreateData = req.body as RecipeCreateData;
  try {
    console.log(req.body);
    console.log(req.files);
  
    //validation checks
    if(req.files != null){
      //how tf do i fix this error in the conditional, linter is complaining here
      if(req.files["thumbnail"] !== undefined){
        data.thumbnail = req.files["thumbnail"][0].path //set the thumbnail path
        data.thumbnail = data.thumbnail.replace("src\\public","")
      }
    }

    //check if the number of imagesAttached match the number of image files in req.files["instructionsImage"]
    let numImgs = 0;
    if(req.body.instructions !== undefined){
      for (const element of req.body.instructions){
        if(element["imageAttached"] != 0)
          numImgs++;
      }
      if(req.files["instructionsImage"] !== undefined){
        console.log("number of correct image files received: " + req.files["instructionsImage"].length);
        console.log("number of files attached to instructions: " + numImgs);
        if(req.files["instructionsImage"].length != numImgs){
          console.log("one of the images was not accepted");
          //throw an error, idk which status
          throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
        }
      }
    }

    //create the recipe, thumbnail already set
    //FIXME: UserID passed in shall be retrieved from the session.
    const recipe = await RecipeService.create(data, req.session.userId);

    //create the ingredients. extract the name, quantity, unit => IngredientData
    //pass in the recipe ID, call the ingredient create service.
    if(req.body.ingredients !== undefined){
      for (const element of req.body.ingredients){
            //TEMPORARY FIX TO WORK WITH BETA PROTOTYPE
            const ingredientData = {} as IngredientData;
            // console.log(ingredientData);

            //TEMPORARY FIX TO WORK WITH BETA PROTOTYPE
            console.log(element);
            ingredientData.name = element as string;

            await IngredientService.createIngredient(ingredientData, recipe);
          }
    }
    

    //create the instructions. iterate through the instructions, grabbing the text.
    //check the bit field, if an image is attached, then pop the next image from the instructionsImage field
    //FIXME: Ordering will be an attribute added to the Instruction Entity.
    let imageIndex = 0;
    let instructionStep = 0;
    if(req.body.instructions !== undefined){
        for(const element of req.body.instructions){
        instructionStep++;
        const instructionData = {} as InstructionData;
        instructionData.instructions = element; //it will depend alot on how the frontend names their data
        instructionData.steps = instructionStep;

        // if(element.imageAttached != 0){
        //   const imagePath : string = req.files["instructionsImage"][imageIndex].path.replace("src\\public","");
        //   instructionData.image = imagePath;
        //   console.log(imagePath);
        //   imageIndex++;
        // }

        // call the instruction create service
        await InstructionService.createInstruction(instructionData, recipe);
      }
    }
    

    //update tags and recipeTags.
    if(req.body.tags !== undefined){
      for (const tag of req.body.tags){
        let tagEntity = await TagService.searchTag(tag);
        if(tagEntity == null){ //create the tag
          const tagData = req.body as TagData;
          tagData.tag = tag;
          tagEntity = await TagService.createTag(tagData);
        }
        else{
          tagEntity = await TagService.incrementTagCounter(tagEntity);
        }
        console.log(tagEntity);
        await TagService.linkTagToRecipe(recipe, tagEntity);
      }
    }

    res.locals.message = "Recipe has been created!";

    //Place the created recipe in a cookbook

    console.log(req.body.cookbook_id);
    const cookbookId : number = req.body.cookbook_id;
    if(cookbookId !== undefined){
      await CookbookService.addRecipe(cookbookId, recipe.id);
    }

    res.redirect('/mycookbooks')

    //res.sendStatus(HTTP_CONST.HTTP_STATUS_CREATED);
    //TODO: below route doesn't exist yet
    //res.redirect("/recipe/" + recipe.id);
  } catch (err) {
    res.locals.message = "An error has occured";
    next(err);
  }
};

export const deleteRecipe = async (req: Request, res: Response, next : NextFunction) : Promise<void> => {
  const data = req.body as RecipeData;
  try {

    //need to make sure user has access to delete the recipe
    const userId : number | undefined = req.session.userId;
    if(userId === undefined){
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }
    const isOwner = await RecipeService.isOwner(userId, data.id)


    if(isOwner){
      const result = await RecipeService.deleteRecipe(data.id);
      console.log(result);
    }
    else{
      console.log(isOwner);
    }
    res.redirect('/mycookbooks');
  } catch (err) {
    next(err)
  }
}


/**
 * Input
 * recipe ID, check user has permissions to edit from req.session
 * delete all existing information for recipe id
 * create recipe information
 */
export const editRecipe = async (req: Request, res: Response, next: NextFunction) : Promise<void> => {
  const data: RecipeEditData = req.body as RecipeEditData;
  try {
    console.log(req.body);
    //make sure user has permission to edit this recipe
    let recipe = await RecipeService.getByID(data.id);
    if(recipe === null){
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }
    console.log(recipe);
    //refactor it later, just get it done for now
    await clearRecipe(recipe);

    recipe.name = data.name;
    recipe.difficultyRating = data.difficultyRating;
    //process recipe thumbnail if there is any

    //validation checks
    if(req.files != null){
      //how tf do i fix this error in the conditional, linter is complaining here
      if(req.files["thumbnail"] !== undefined){
        data.thumbnail = req.files["thumbnail"][0].path.replace("src\\public\\","") //set the thumbnail path
      }
    }
    recipe.thumbnail = data.thumbnail;
    recipe = await RecipeService.updateRecipe(recipe);

    if(recipe === null){
      console.log("Something happened while updating the recipe");
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }

    //same process as create recipe but for the other data...
    //check if the number of imagesAttached match the number of image files in req.files["instructionsImage"]
    let numImgs = 0;
    for (const element of req.body.instructions){
      if(element["imageAttached"] != 0){
        numImgs++;
      }
    }
    if(req.files["instructionsImage"] !== undefined){
      console.log("number of correct image files received: " + req.files["instructionsImage"].length);
      console.log("number of files attached to instructions: " + numImgs);
      if(req.files["instructionsImage"].length != numImgs){
        console.log("one of the images was not accepted");
        //throw an error, idk which status
        throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
      }
    }

    for (const element of req.body.ingredients){
      const ingredientData = element as IngredientData;
      //console.log(ingredientData);
      await IngredientService.createIngredient(ingredientData, recipe);
    }

    //create the instructions. iterate through the instructions, grabbing the text.
    //check the bit field, if an image is attached, then pop the next image from the instructionsImage field
    //FIXME: Ordering will be an attribute added to the Instruction Entity.
    let imageIndex = 0;
    let instructionStep = 0;
    for(const element of req.body.instructions){
      instructionStep++;
      const instructionData = element as InstructionData;
      instructionData.steps = instructionStep;
      instructionData.instructions = element.text; //it will depend alot on how the frontend names their data
      if(element.imageAttached != 0){
        const imagePath : string = req.files["instructionsImage"][imageIndex].path.replace("src\\public\\","");
        instructionData.image = imagePath;
        console.log(imagePath);
        imageIndex++;
      }
      // call the instruction create service
      await InstructionService.createInstruction(instructionData, recipe);
    }

    //update tags and recipeTags.
    for (const tag of req.body.tag){
      let tagEntity = await TagService.searchTag(tag);
      if(tagEntity == null){ //create the tag
        const tagData = {} as TagData; //insidious bug here with the id if using req.body as TagData
        tagData.tag = tag;
        tagEntity = await TagService.createTag(tagData);
      }
      else{
        tagEntity = await TagService.incrementTagCounter(tagEntity);
      }
      console.log(tagEntity);
      await TagService.linkTagToRecipe(recipe, tagEntity); //should check if an existing link already exists
    }
    
    res.sendStatus(HTTP_CONST.HTTP_STATUS_OK);
  } catch (err) {
    next(err);
  }
}

const clearRecipe = async (recipe : Recipe): Promise<boolean> => {
  //may want to clear the photos in the instructions as well
  //clear the instructions
  let result = await InstructionService.clearInstructionsFromRecipe(recipe);
  console.log("Instructions have been cleared: " + result);
  //clear the ingredients
  result = await IngredientService.clearIngredientsFromRecipe(recipe);
  console.log("Ingredients have been cleared: " + result);
  //clear the tag links
  result = await TagService.clearTagToRecipeLink(recipe);
  console.log("Tags have been cleared from the Recipe: " + result);
  return true;
}



export const bookmarkARecipe = async (req: Request, res: Response, next: NextFunction) : Promise<void> => {
  //incoming data, recipe_id, user_id, 
  const data = req.body as BookmarkAllData;
  try {
    const recipeId : number = req.body.recipe_id;
    const userId : number = req.session.userId;
    // userId will later be retrieved from the session object

    const user = await getByID(userId);
    if(user == null){
      console.log("current user couldn't be found");
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }
    const recipe = await RecipeService.getByID(recipeId);


    if(recipe == null){
      console.log("recipe couldn't be found");
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }

    console.log("Bookmarking a Recipe")
    console.log(userId);
    console.log(recipeId);
    console.log(user);
    console.log(recipe);

    let result = await BookmarkService.getBookmark(user, recipe);
    if(result == null){ //no existing bookmark exists
      result = await BookmarkService.bookmarkARecipe(user, recipe);
    }

    console.log(result);

    //Send an appropriate response to the Frontend
    res.sendStatus(HTTP_CONST.HTTP_STATUS_OK);
  } catch (err) {
    next(err);
  }
}

export const unBookmarkARecipe = async (req: Request, res: Response, next: NextFunction) : Promise<void> => {
  //incoming data, recipe_id, user_id, 
  const data = req.body as BookmarkAllData;
  try {
    const recipeId : number = req.body.recipe_id;
    const userId : number = req.session.userId;
    // userId will later be retrieved from the session object

    const user = await getByID(userId);
    if(user == null){
      console.log("current user couldn't be found");
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }
    const recipe = await RecipeService.getByID(recipeId);
    if(recipe == null){
      console.log("recipe couldn't be found");
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }

    console.log("Unbookmarking a Recipe")
    console.log(userId);
    console.log(recipeId);
    console.log(user)
    console.log(recipe)

    const bookmark = await BookmarkService.getBookmark(user, recipe);
    if(bookmark != null){ //no existing bookmark exists
      console.log(bookmark);
      const result = await BookmarkService.deleteBookmark(bookmark);
      console.log(result);
    }
    else{
      console.log("Bookmark to delete couldn't be found");
    }

    //Send an appropriate response to the Frontend
    res.sendStatus(HTTP_CONST.HTTP_STATUS_OK);
  } catch (err) {
    next(err);
  }
}

export const getBookmarkedRecipes = async (req : Request, res: Response, next: NextFunction) : Promise<void> => {
  //check the user's id in the req.session object
  //load all the recipes that the user has bookmarked
  //return that information in the response as an array of recipes.
  try {
    //should be retrieved from sessions
    const userId : number = req.session.userId;
    const user = await getByID(userId);
    if(user == null){
      console.log("User couldn't be found");
      throw new HttpError(HTTP_CONST.HTTP_STATUS_BAD_REQUEST);
    }

    const recipes : Recipe[] = await BookmarkService.getAllBookmarkedRecipesFromUser(user);
    console.log(recipes)
    //embed recipe array in res.locals or json or whatever

    res.sendStatus(HTTP_CONST.HTTP_STATUS_OK);


  } catch (err) {
    next(err)
  }

}
