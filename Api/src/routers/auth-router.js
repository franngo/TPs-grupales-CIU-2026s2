import express from "express";

export const authRouter = (authController) => {
    const authRouter = express.Router();

    authRouter.get('/users/', authController.getTest.bind(authController));

    return authRouter;
}