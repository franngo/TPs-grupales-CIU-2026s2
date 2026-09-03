import express from "express";
import { validatePageNumber } from "../middlewares/validate.query.js";

export const userRouter = (userController, tokenController) => {
    const userRouter = express.Router();

    userRouter.get(
        "/",
        tokenController.authenticate(),
        userController.getUsers.bind(userController)
    );

    userRouter.get(
        "/:userId",   
        userController.getUser.bind(userController)
    );

    userRouter.get(
        "/:userId/products/",
        validatePageNumber,
        userController.getUserProducts.bind(userController)
    );

    return userRouter;
};
