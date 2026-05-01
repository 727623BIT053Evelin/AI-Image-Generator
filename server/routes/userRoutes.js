import express from 'express'
import {registerUser, loginUser, userCredits, paymentRazorpay, verifyRazorpay} from '../controllers/userController.js'
import userAuth from '../middleware/auth.js';

const userRouter=express.Router();

//creating user rounter endpoint
userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
//userAuth is the middleware
userRouter.get('/credits',userAuth,userCredits);
userRouter.post('/pay-razor',userAuth,paymentRazorpay);
userRouter.post('/verify-razor',userAuth,verifyRazorpay);
export default userRouter;

//localhost:4000/api/user/register -->it will hit the register endpoint and call the RegisterUser function in userController.js
//localhost:4000/api/user/login --> it will hit the login endpoint and call the LoginUser function in userController.js
//localhost:4000/api/user/credits