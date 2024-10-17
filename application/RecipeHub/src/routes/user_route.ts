import { Router } from "express";
import {
  registerUser,
  loginUser,
} from "../controllers/user_controller";
// const { registerUser, loginUser } = require("../controllers/user_controllers");
// TODO: Import middleware

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/profile");

module.exports = router;
