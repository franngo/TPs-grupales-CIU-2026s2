import express from "express";

export const userRouter = (userController) => {
    const userRouter = express.Router();

    userRouter.get('/users/', userController.getTest.bind(userController));

    return userRouter;
}