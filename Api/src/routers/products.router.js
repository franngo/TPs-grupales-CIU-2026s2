import express from "express";

export const productsRouter = (productController, tokenController) => {
	const productsRouter = express.Router();

	productsRouter.get(
		"/products/:productId/related",
		productController.getRelatedProducts.bind(productController),
	);
	productsRouter.put(
		"/products/:productId/like",
		tokenController.authenticate(),
		productController.updateLike.bind(productController),
	);
	productsRouter.post(
		"/products/:productId/question",
		tokenController.authenticate(),
		productController.addQuestion.bind(productController),
	);
	productsRouter.put(
		"/products/:productId/question/:questionId",
		tokenController.authenticate(),
		productController.answerQuestion.bind(productController),
	);

	return productsRouter;
};
