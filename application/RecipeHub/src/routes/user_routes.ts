import { Router } from 'express';
import { registerUser, loginUser, getProfile } from '../controllers/user_controller';
// TODO: Import middleware

const router = Router();

// TODO: Public routes
router.post('/register', middleware1, registerUser); // Register a new user
router.post('/login', middleware2, loginUser); // Login a user

// TODO: Protected route (user must be authenticated)
router.get('/profile', middleware3, getProfile); // Get user profile

export default router;
