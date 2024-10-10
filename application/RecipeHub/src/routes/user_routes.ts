import { Router } from 'express';
// TODO: Import the user controller
// TODO: Import the user middleware

const router = Router();

// Public routes
router.post('/register', validateUser, registerUser); // Register a new user
router.post('/login', validateLogin, loginUser); // Login a user

// Protected route (user must be authenticated)
router.get('/profile', authMiddleware, getProfile); // Get user profile

export default router;
