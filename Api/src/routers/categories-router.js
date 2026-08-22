import express from "express";

export const categoriesRouter = (categoriesController) => {
    const categoriesRouter = express.Router();

    categoriesRouter.get('/users/', categoriesController.getTest.bind(categoriesController));

    return categoriesRouter;
}