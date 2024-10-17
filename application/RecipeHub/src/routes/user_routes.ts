import { Router } from "express";
// import { registerUser, loginUser, getProfile } from '@controllers/user_controller';
const { registerUser, loginUser } = require("../controllers/user_controllers");
// TODO: Import middleware

const router = Router();


router.post("/register", registerUser); // Register a new user
router.post("/login", loginUser); // Login a user


router.get("/profile" /*getProfile*/); // Get user profile

module.exports = router;
