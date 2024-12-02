import * as UserController from "@controllers/user_controller";
import { validateBody } from "@middleware/validation";
import { Router } from "express";

export const router = Router();

router.get("/:id(\\d+)", UserController.getUserByID);

router.post("/register", /*validateBody,*/ UserController.registerUser);
router.post("/login", /*validateBody,*/ UserController.loginUser);

router.get("/logout", UserController.logoutUser);
