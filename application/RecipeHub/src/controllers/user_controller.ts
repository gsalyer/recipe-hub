import { Request, Response } from "express";
import { User } from "../models/user_model";

import bcrypt from "bcrypt";

// TODO: Register new user
export const registerUser = async (req: Request, res: Response) => {
    const userData: { name, email, password } = req.body;
    
};

// TODO: Login existing user
export const loginUser = async (req: Request, res: Response) => {};

// TODO: Get user profile
export const getProfile = async (req: Request, res: Response) => {};
