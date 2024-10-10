import { Router } from 'express';
import { registerUser, loginUser, getProfile } from '../controllers/user_controller';
// TODO: Import the user middleware

const router = Router();

// TODO: Public routes
router.post('/register', validateUser, registerUser); // Register a new user
router.post('/login', validateLogin, loginUser); // Login a user

// TODO: Protected route (user must be authenticated)
router.get('/profile', authMiddleware, getProfile); // Get user profile

export default router;
