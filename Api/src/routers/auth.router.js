import express from "express";
import { validateSchema } from "../middlewares/validate.schema.js";
import { validarSchemaLogin } from "../schemas/auth.schemas.js";
import { validarSchemaRegister } from "../schemas/auth.schemas.js";

export const authRouter = (authController) => {
	const authRouter = express.Router();

	authRouter.post(
		"/login/",
		validateSchema(validarSchemaLogin),
		authController.login.bind(authController)
	);

	authRouter.post(
		"/register/",
		validateSchema(validarSchemaRegister),
		authController.register.bind(authController)
	);

	return authRouter;
};



