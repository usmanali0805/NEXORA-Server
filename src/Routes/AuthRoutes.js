import { Router } from "express";
import { LoginController, SignupController } from "../controllers/AuthController";

const AuthRouter = Router()

AuthRouter.post('/signup' , SignupController)
AuthRouter.post('/login' , LoginController)


export default AuthRouter