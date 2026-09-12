import express from "express";
import { validateQueryParamsSchema } from "../middlewares/validate.schema.js";
import { pageQuerySchema } from "../schemas/products.schemas.js";

export const categoriesRouter = (categoriesController) => {
	const categoriesRouter = express.Router();

	categoriesRouter.get(
		"/",
		categoriesController.getCategories.bind(categoriesController)
	);

	categoriesRouter.get(
		"/:id",
		validateQueryParamsSchema(pageQuerySchema),
		categoriesController.getCategoriesById.bind(categoriesController)
	);

	return categoriesRouter;
};
