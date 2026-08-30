import express from "express";

export const searchRouter = (searchController) => {
	const searchRouter = express.Router();

	searchRouter.get("/search", searchController.searchProducts.bind(searchController));

	return searchRouter;
};
