import express from "express";

export const userRouter = (userController) => {
	const userRouter = express.Router();

	userRouter.get("/users/", userController.getUsers.bind(userController));
	userRouter.get("/users/:userId", userController.getUser.bind(userController));
	userRouter.get("/users/:userId/:products", userController.getUserProducts.bind(userController));

	return userRouter;
};
