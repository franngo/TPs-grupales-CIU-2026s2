import express from "express";
import { autenticador } from "../middlewares/autenticador";

export const userRouter = (userController, tokenController) => {
    const userRouter = express.Router();

    userRouter.get(
        "/users/",
        tokenController.authenticate("user"),
        userController.getUsers.bind(userController)
    );

    userRouter.get(
        "/users/:userId",
        userController.getUser.bind(userController)
    );

    userRouter.get(
        "/users/:userId/:products",
        userController.getUserProducts.bind(userController)
    );

    return userRouter;
};
