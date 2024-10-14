import { Router } from 'express';
// import { registerUser /*loginUser, getProfile*/ } from '../controllers/user_controller';
const {registerUser, loginUser} = require('../controllers/user_controller');
// TODO: Import middleware

const router = Router();

// TODO: Public routes
router.post('/register', registerUser); // Register a new user
router.post('/login', loginUser); // Login a user

// TODO: Protected route (user must be authenticated)
router.get('/profile', /*getProfile*/); // Get user profile

module.exports = router;
