import express from "express";
import { validateQueryParamsSchema } from "../middlewares/validate.schema.js";
import { searchProductsQueryParamsSchema } from "../schemas/search.schemas.js";

export const searchRouter = (searchController) => {
	const searchRouter = express.Router();

	searchRouter.get(
		"/search",
		validateQueryParamsSchema(searchProductsQueryParamsSchema),
		searchController.searchProducts.bind(searchController)
	);

	return searchRouter;
};
