import type { User } from "@entities/user_entity";
import type { UserCreateData, UserLoginData } from "@interfaces/user_interface";
import * as UserService from "@services/user_service";
import { HttpError } from "@utils/http_error";
import { compareSync, hash } from "bcrypt";
import type { NextFunction, Request, Response } from "express";
import { constants as HTTP_CONST } from "http2";

const findUser = async (data: UserLoginData): Promise<User | null> => {
  if (data.username !== undefined) {
    return await UserService.getByUsername(data.username);
  } else if (data.email !== undefined) {
    return await UserService.getByEmail(data.email);
  }
  return null;
};

export const getUserByID = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = parseInt(req.params.id);
    const user = await UserService.getByID(id);
    if (user === null) {
      throw new HttpError(HTTP_CONST.HTTP_STATUS_NOT_FOUND, "User not found");
    }
    res.status(HTTP_CONST.HTTP_STATUS_OK).send(user);
  } catch (err) {
    next(err);
  }
};

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    console.log("attempting to register user");
    const data: UserCreateData = req.body as UserCreateData;
    const { username, email } = data;

    const user1 = await UserService.getByUsername(username);
    const user2 = await UserService.getByEmail(email);

    if (user1 !== null || user2 !== null) {
      throw new HttpError(
        HTTP_CONST.HTTP_STATUS_BAD_REQUEST,
        "Username or email already exists",
        "/register",
      );
    }

    const salt = 10;
    const hashPassword = await hash(data.password, salt);
    data.password = hashPassword;
    console.log ("Enter UserService.create");
    const user = await UserService.create(data);
    console.log ("exit userService.create");
    if (user === null) {
      throw new HttpError(
        HTTP_CONST.HTTP_STATUS_BAD_REQUEST,
        "Invalid user data",
        "/register",
      );
    }
    res.redirect("/login");
  } catch (err) {
    next(err);
  }
};

// TODO: Login existing user
export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    console.log("Looking for user");
    const data: UserLoginData = req.body as UserLoginData;
    const user = await findUser(data);
    if (user === null) {
      //Instead of throwing an error and rendering a WIP page,
      //Display an error message overlay to the user
      //and redirect to the login page to try again.

      // throw new HttpError(
      //   HTTP_CONST.HTTP_STATUS_BAD_REQUEST,
      //   "Invalid login credentials",
      // );

      console.log("User could not be found");

      res.redirect('/login');
      return;
    }
    console.log("User found");
    console.log(data.password + " " + user.password);
    if (compareSync(data.password, user.password)) {
      console.log("Passwords match");
      //FIXME: SESSIONS ARE WORKING, BUT NEED TO LOOK INTO REGENERATE.
      
      // req.session.regenerate((err) => {
      //   if (err !== null){
      //     console.log("there was an error regnerating the session");
      //     next(err);
      //   }
      // });
      const { id, username } = user;
      req.session.userId = id;
      req.session.username = username;
      console.log(req.session);
      console.log(req.sessionID);

      // Note: Save is done automatically at the end of the HTTP response if session data has been altered
      req.session.save((err) => {
        if (err !== undefined) {
          console.log("There was an error saving the session");
          next(err);
        }
        else{
          //The redirect must be in this callback, otherwise, a very weird bug happens
          //where the navbar isn't updated upon login redirect to homepage.
          console.log("Redirecting to home");
          res.redirect("/");
        }
      });
    }
    else{
      console.log("Passwords don't match");
      res.redirect("/login");
    }
  } catch (err) {
    console.log("Error found");
    next(err);
  }
};

export const logoutUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  console.log("Entering logout");
  console.log(req.session);
  console.log(req.sessionID);
  //req.session.userId = undefined;
  req.session.destroy((err) => {
    if (err !== undefined) {
      console.log("Error in destroying the session");
      console.log(err);
      next(err);
    }
    else {
      res.clearCookie('connect.sid');
      console.log("Logged out");
      res.redirect("/login");
      //res.status(HTTP_CONST.HTTP_STATUS_OK).send("Logged out");
      //do a redirect to the login page, ^ however the response has already been sent.
    };
  });
  //res.redirect("/");
};
