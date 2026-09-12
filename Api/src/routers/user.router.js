import express from "express";
import { validateQueryParamsSchema } from "../middlewares/validate.schema.js";
import { pageQuerySchema } from "../schemas/products.schemas.js";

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
        validateQueryParamsSchema(pageQuerySchema),
        userController.getUserProducts.bind(userController)
    );

    return userRouter;
};
