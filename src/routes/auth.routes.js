import { Router } from "express";
import { authUser } from "../middleware/auth.middleware.js";
import { registerUser,loginUser, logoutUser,getUser } from "../controller/auth.controller.js";



const router = Router()

router.route("/register").post(registerUser)
router.route("/login").post(loginUser)
router.route("logout").post(logoutUser)

//SECURED ROUTES
router.route("/me").get(authUser,getUser)

export default router