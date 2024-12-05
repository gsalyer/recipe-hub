import { Cookbook } from "@entities/cookbook_entity";
import type { User } from "@entities/user_entity";
import type {
  CookbookAllData,
  CookbookCreateData,
} from "@interfaces/cookbook_interface";
import { UserData } from "@interfaces/user_interface";

import * as CookbookService from "@services/cookbook_service";
import * as UserService from "@services/user_service";
import type { NextFunction, Request, Response } from "express";
import { constants as HTTP_CONST } from "http2";


export const createCookbook = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  console.log("Creating a cookbook");
  const data: CookbookCreateData = req.body as CookbookCreateData;

  if(req.body.private === "on"){
    data.private = false;
  }else{
    data.private = true;
  }
  //Get the userID from the req.session.userID
  const user: UserData = await UserService.getByID(req.session.userId);


  data.user = user;

  try {
    if (req.file !== undefined) {
      const {file : {path},} = req;
      data.thumbnail = path;
      data.thumbnail = data.thumbnail.replace("src\\public\\","\\");
    }
    const cookbook = await CookbookService.create(data);

    const contributors = req.body.contributors;

    

    for(const i of contributors){
      let username = await UserService.getByUsername(i);
      await CookbookService.addCollaborator(username,cookbook);

    }

    

    
    res.redirect("/myCookbooks");
  } catch (err) {
    next(err);
  }
};


//myCookbooks page
export const getCookbooksByUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    //We get the user from sessions
    //const userID = req.session.userId;

    const userID = 1;

    if(!req.session.userId){
      next();
    }
    const myCookbooks = await CookbookService.getByUser(req.session.userId);


    res.locals.utc= myCookbooks;

    console.log(res.locals.utc);

    next();
  } catch (err) {
    next(err);
  }
};

export const deleteCookbook = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {

    //We will get the user from sessions and cookbook Id from the front end

    const userID = 1;
    const cookbookID = 7;

    //Checking if the user has permission to delete the cookbook
    const isOwner = await CookbookService.cookbookOwner(userID, cookbookID);

    console.log(isOwner);

    if (!isOwner) {
      console.log("User doesnt have permission to delete");
      res
        .sendStatus(HTTP_CONST.HTTP_STATUS_NOT_ACCEPTABLE)
        .send("Permission Denied");
        next();
    }

    await CookbookService.deleteCookbook(cookbookID);

    console.log("cookbook deleted");

    res
      .sendStatus(HTTP_CONST.HTTP_STATUS_OK)
      .send("Succesfully removed cookbook");
  } catch (err) {
    next(err);
  }
};

//Still figuring out how collaboration will work

export const removeCollaborator = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {

    //We get the user that is being removed and cookbook from the frontend, the user thats doing the removing from sessions

    const owner = 2;
    const user = 1;
    const cookbook = 2;

    //Check if the session user is the owner
    const isOwner = await CookbookService.cookbookOwner(owner, cookbook);

    if (!isOwner) {
      console.log("You cant remove user from the cookbook");
      res
        .sendStatus(HTTP_CONST.HTTP_STATUS_NOT_ACCEPTABLE)
        .send("Permission Denied");
    }


    await CookbookService.removeCollaborator(user, cookbook);

    res
      .sendStatus(HTTP_CONST.HTTP_STATUS_OK)
      .send("Succesfully removed cookbook");
      console.log("Succesfully removed user")
  } catch (err) {
    next(err);
  }
};


export const setVisibility = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    //We get the cookbookID from the front end and the visibility
    const visibility = false;
    const cookbookID = 3;

    await CookbookService.setCookbookVisibility(cookbookID, visibility);

    console.log("Changed visibility")

    res
      .sendStatus(HTTP_CONST.HTTP_STATUS_OK)
  } catch (err) {
    next(err);
  }
};

//Inside of a cookbook
export const getRecipesFromCookbook = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {

    const {
      params: { id },
    } = req;

    const recipes = await CookbookService.getRecipesByCookbook(+id);
    const users = await CookbookService.collaborators(+id)

    const cookbook = await CookbookService.getByID(+id);

    res.locals.rtc = recipes;
    res.locals.users = users;
    res.locals.rtc.cookbook = cookbook;

    console.log(res.locals.rtc)

    //redirect viewRecipesInCookbook page
    res.status(HTTP_CONST.HTTP_STATUS_OK).send(res.locals.rtc.cookbook);
  } catch (err) {
    next(err);
  }
};

export const removeExistingRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    //We can get the RecipeToCookbok ID and cookbook ID from the frontend
    //We get the user from session and validate if they have editor/owner permission

    const recipeToCookbookID = 3;
    const user = 1;
    const cookbook = 1;

    //Check if the user has permission either editor/owner

    const hasPermission = await CookbookService.permission(user, cookbook);

    if (!hasPermission) {
      console.log("You cant remove recipe");
      res
        .sendStatus(HTTP_CONST.HTTP_STATUS_NOT_ACCEPTABLE)
        .send("Permission Denied");
    }

    //Removing the recipe from cookbbok (Doesnt delete the recipe)
    await CookbookService.removeRecipe(recipeToCookbookID);
    console.log("removal successful");

    res.sendStatus(HTTP_CONST.HTTP_STATUS_OK);
  } catch (err) {
    next(err);
  }
};

//Still not sure if we are going to implement this
export const addExistingRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    //We get the ID of the cookbook from the query paramater?
    //we get the recipe from the frontend

    const cookbookID = 1;
    const recipeID = 8;

    await CookbookService.addRecipe(cookbookID, recipeID);

    console.log("Recipe Has been added");

    res.sendStatus(HTTP_CONST.HTTP_STATUS_OK);
  } catch (err) {
    next(err);
  }
};

//Getting all the public cookbooks
export const getallPublicCookbooks = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
  
    const cookbook: Cookbook[] | null = await CookbookService.getAllPublicCookbooks();

    res.locals.cookbooks = cookbook;
    console.log(res.locals)
    

  } catch (err) {
    next(err);
  }
};

export const addCollaborator = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {

    //We get the cookbook ID from the routes
    //We get the user from sessions
    //We get the username from the body

    const userID = 2;
    const cookbookID = 2;

    const username = "keyroguepuma";


    //Check if the User is the owner
    const isOWner = await CookbookService.cookbookOwner(userID,cookbookID);

    if(!isOWner){
      res.sendStatus(HTTP_CONST.HTTP_STATUS_NOT_ACCEPTABLE).send("Not owner")
      console.log("not owner")
      next();
    }

    //Check if the username exists
    const user: User | null = await UserService.getByUsername(username);

    if(user === null){
      res.sendStatus(HTTP_CONST.HTTP_STATUS_NOT_ACCEPTABLE)
      console.log("Username doesnt exist")
      next();
    }

    //Add as a contributor
    const cookbook: Cookbook | null = await CookbookService.getByID(cookbookID);

    await CookbookService.addCollaborator(user,cookbook);

    console.log("Succesfully added new user");



  } catch (err) {
    next(err);
  }
};

//Edit Cookbook
export const EditCookbook = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    


    const data: CookbookAllData = req.body as CookbookAllData;

    if (req.file !== undefined) {
      const {file : {path},} = req;
      data.thumbnail = path;
    }
    
    //Get the cookbook ID from the front end
    //Get the User ID from sessions

    console.log(data.name)
    const userID = 4;
    const cookbookID = 5;

    //Check if the user is a contributor
    const hasPermission = await CookbookService.permission(userID, cookbookID);

    if(!hasPermission){
      console.log("User doesnt have permission to edit cookbook");
      next();
    }

    //Calling the edit function
    if(data.name !== null){
      await CookbookService.cookbookNameEdit(cookbookID, data.name)
      console.log("Succesfully changed names");

    }

    if(data.description !== null){
      await CookbookService.cookbookDescriptionEdit(cookbookID, data.description)
      console.log("Succesfully changed description")
    }

    if(data.thumbnail !== null){
      await CookbookService.cookbookThumbnailEdit(cookbookID, data.thumbnail)
      console.log("Succesfully changed thumbnail")
    }

  } catch (err) {
    next(err);
  }
};