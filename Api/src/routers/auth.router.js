import express from "express";
import { validateSchema } from "../middlewares/validateSchema.js";

export const authRouter = (authController) => {
	const authRouter = express.Router();

	authRouter.post("/login/",validateSchema(validarSchemaLogin), authController.login.bind(authController));
	//authRouter.post("/register/", authController.register.bind(authController));

	return authRouter;
};



