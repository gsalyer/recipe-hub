import { Request, Response } from "express";
import { createUser, findUserByEmail } from "../models/user_model";

import bcrypt from "bcrypt";

// TODO: Register new user
export const registerUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const retrievedUser = await findUserByEmail(email);
  if (retrievedUser) {
    //TODO: Proper error handling
    console.log("User already exists");
    return res.status(400);
  } else {
    try {
      const saltRounds = 10;
      const passHash = await bcrypt.hash(password, saltRounds);
      const newUser = await createUser({ name, email, password: passHash });

      // TODO: Redirect to login page
      console.log("User " + newUser.id + " created");
      return res.status(201);
    } catch (err) {
      // TODO: Proper error handling
      console.log(err);
      return res.status(500);
    }
  }
};

// TODO: Login existing user
// export const loginUser = async (req: Request, res: Response) => {};
