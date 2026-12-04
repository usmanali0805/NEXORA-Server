import { Router } from "express";
import { LoginController, SignupController } from "../controllers/AuthController.js";

const AuthRouter = Router()

AuthRouter.post('/signup' , SignupController)
AuthRouter.post('/login' , LoginController)


export default AuthRouter