import express from "express";

export const productsRouter = (productController) => {
	const productsRouter = express.Router();

	productsRouter.get(
		"/products/:productId/related",
		productController.getRelatedProducts.bind(productController),
	);
	productsRouter.put(
		"/products/:productId/like",
		productController.updateLike.bind(productController),
	);
	productsRouter.post(
		"/products/:productId/question",
		productController.addQuestion.bind(productController),
	);
	productsRouter.put(
		"/products/:productId/question/:questionId",
		productController.answerQuestion.bind(productController),
	);

	return productsRouter;
};
