import { Request, Response, NextFunction } from "express";
import { HttpError } from "../utils/http_error";
import { createUser, findUserByEmail } from "../services/ex_user_model";

import bcrypt from "bcrypt";
import { AppDataSource } from "../config/data_source";
import { RegisteredUser } from "../entities/user_entity";
import { UserService } from "../services/user_services";

// TODO: Register new user
export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { firstName, lastName, username, password, confirmPassword, email } =
      req.body;

    if (password != confirmPassword) {
      console.log("Password and Confirm password doesnt match");
      res.redirect("/registration");
      return;
    }

    let isUserValid = await UserService.register(
      firstName,
      lastName,
      username,
      password,
      email
    );

    if (isUserValid == true) {
      console.log("Success");
      res.redirect("/");
      return;
    } else {
      console.log("username or email already exist");
      res.redirect("/registration");
      return;
    }
  } catch (err) {
    console.log(err);
    next(err);
  }
};

// TODO: Login existing user
export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { username, password } = req.body;

    let doesAccountExist = await UserService.authenticate(username, password);

    if (doesAccountExist == true) {
      console.log("Success");
      res.send("Valid Credentials, Logged in!");
    } else {
      console.log("Invalid credentials");
      res.send("Invalid Credentials!");
    }
  } catch (err) {
    next(err);
  }
};
