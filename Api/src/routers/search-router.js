import express from "express";

export const searchRouter = (searchController) => {
    const searchRouter = express.Router();

    searchRouter.get('/users/', searchController.getTest.bind(searchController));

    return searchRouter;
}