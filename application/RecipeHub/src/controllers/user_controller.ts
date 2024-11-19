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
      throw new HttpError(
        HTTP_CONST.HTTP_STATUS_BAD_REQUEST,
        "Invalid login credentials",
      );
    }
    console.log("User Found");
    console.log(data.password + " " + user.password);
    if (compareSync(data.password, user.password)) {
      console.log("Enter if statement");
      //FIXME: SESSIONS NOT YET WORKING, PROGRAM WILL THROW AN ERROR UPON LOGIN
      
      /*
      req.session.regenerate((err) => {
        if (err !== null) next(err);
      });
      const { id, username } = user;
      req.session.userId = id;
      req.session.username = username;
      req.session.save((err) => {
        if (err !== null) next(err);
      });
      */
      
      console.log("Redirecting to home");
      res.redirect("/");
    }
    else{
      console.log("Couldn't login");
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
  req.session.userId = undefined;
  req.session.destroy((err) => {
    if (err !== null) next(err);
    else res.status(HTTP_CONST.HTTP_STATUS_OK).send("Logged out");
  });
  res.redirect("/");
};
