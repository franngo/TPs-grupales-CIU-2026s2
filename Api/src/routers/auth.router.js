import express from "express";


export const authRouter = (authController) => {
	const authRouter = express.Router();

	authRouter.get("/login/", authController.login.bind(authController));
	authRouter.get("/register/", authController.register.bind(authController));

	return authRouter;
};



