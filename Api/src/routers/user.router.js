import express from "express";


export const userRouter = (userController, tokenController) => {
    const userRouter = express.Router();

    userRouter.get(
        "/users/",
        tokenController.authenticate(),
        userController.getUsers.bind(userController)
    );

    userRouter.get(
        "/users/:userId",
        userController.getUser.bind(userController)
    );

    userRouter.get(
        "/users/:userId/:products/",
        //agregar middleware como el que hizo franco
        userController.getUserProducts.bind(userController)
    );

    return userRouter;
};
