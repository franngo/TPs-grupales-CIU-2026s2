import express from "express";

export const cartRouter = (cartController) => {
    const cartRouter = express.Router();

    cartRouter.get('/users/', cartController.getTest.bind(cartController));

    return cartRouter;
}