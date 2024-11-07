import type { User } from "@entities/user_entity";
import type { UserCreateData, UserLoginData } from "@interfaces/user_interface";
import * as UserService from "@services/user_service";
import { HttpError } from "@utils/http_error";
import { compareSync, hash } from "bcrypt";
import type { NextFunction, Request, Response } from "express";
import { constants as HTTP_CONST } from "http2";

export const getUserByID = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = parseInt(req.params.id);
    const user = await UserService.getUserByID(id);
    if (user === null) {
      throw new HttpError(HTTP_CONST.HTTP_STATUS_NOT_FOUND, "User not found");
    }
    res.status(HTTP_CONST.HTTP_STATUS_OK).send(user);
  } catch (err) {
    next(err);
  }
}

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data: UserCreateData = req.body as UserCreateData;
    const { username, email } = data;

    const user1 = await UserService.getUserByUsername(username);
    const user2 = await UserService.getUserByEmail(email);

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
    const user = await UserService.register(data);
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
    const data: UserLoginData = req.body as UserLoginData;
    const { id, username, email, password } = data;
    let user: User | null = null;
    if (id !== undefined) {
      user = await UserService.getUserByID(id);
    } else if (username !== undefined) {
      user = await UserService.getUserByUsername(username);
    } else if (email !== undefined) {
      user = await UserService.getUserByEmail(email);
    }
    if (user === null) {
      throw new HttpError(
        HTTP_CONST.HTTP_STATUS_BAD_REQUEST,
        "Invalid login credentials",
      );
    }
    if (compareSync(password, user.password)) {
      req.session.regenerate((err) => {
        if (err !== null) next(err);
      });
      const { id, username } = user;
      req.session.userId = id;
      req.session.username = username;
      req.session.save((err) => {
        if (err !== null) next(err);
      });
      res.redirect("/");
    }
  } catch (err) {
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
