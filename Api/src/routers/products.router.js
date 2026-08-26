import express from "express";

export const productsRouter = (productController) => {
	const productsRouter = express.Router();

	productsRouter.get(
		"/products/:productId/related",
		productController.getRelatedProducts.bind(productController),
	);
	productsRouter.get(
		"/products/:productId/like",
		productController.updateLike.bind(productController),
	);
	productsRouter.get(
		"/products/:productId/question",
		productController.getTest3.bind(productController),
	);
	productsRouter.get(
		"/products/:productId/question/:questionId",
		productController.getTest4.bind(productController),
	);

	return productsRouter;
};
