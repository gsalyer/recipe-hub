import { Request, Response, NextFunction } from "express";

import { UserService } from "../services/user_services";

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

    if (isUserValid) {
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

    if (doesAccountExist) {
      console.log("Success");
      res.redirect("/");
    } else {
      console.log("Invalid credentials");
      res.redirect("/login");
    }
  } catch (err) {
    next(err);
  }
};
