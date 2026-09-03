import express from "express";

export const categoriesRouter = (categoriesController) => {
	const categoriesRouter = express.Router();

	categoriesRouter.get(
		"/",
		categoriesController.getCategories.bind(categoriesController)
	);

	categoriesRouter.get(
		"/:id",
		categoriesController.getCategoriesById.bind(categoriesController)
	);

	return categoriesRouter;
};
