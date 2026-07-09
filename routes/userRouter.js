import express from 'express';
import { createUser, loginUser } from '../controllers/userController.js';

const userRouter = express.Router();

// Register route එක පැහැදිලිව දාන්න
userRouter.post("/register", createUser); 

// Login route එක
userRouter.post("/login", loginUser);

export default userRouter;