import express from "express";

export const productsRouter = (productController) => {
	const productsRouter = express.Router();

	productsRouter.get(
		"/users/",
		productController.getTest.bind(productController),
	);

	return productsRouter;
};
