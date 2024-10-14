import { Request, Response, NextFunction } from "express";
//import { UserError } from "../utils/user_error";
//import { createUser, findUserByEmail } from "../models/ex_user_model";

import bcrypt from "bcrypt";

// TODO: Register new user
export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  // const { name, email, password } = req.body;

  // const retrievedUser = await findUserByEmail(email);
  // if (retrievedUser) {
  //   throw new UserError("User already exists", "/register", 400);
  // } else {
  //   try {
  //     const saltRounds = 10;
  //     const passHash = await bcrypt.hash(password, saltRounds);
  //     const newUser = await createUser({ name, email, password: passHash });

  //     console.log("New user created: ", newUser);
  //   } catch (err) {
  //     // TODO: Proper error handling
  //     console.log(err);
  //     next(err);
  //   }
  // }
  res.send("Form submit has routed correctly to user_controller!")
};

// TODO: Login existing user
// export const loginUser = async (req: Request, res: Response, next: NextFunction) => {};
