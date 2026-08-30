import express from "express";

export const productsRouter = (productController, tokenController) => {
	const productsRouter = express.Router();

	productsRouter.get(
		"/products/",
		productController.getAllProducts.bind(productController),
	);

	productsRouter.post(
		"/products/",
		tokenController.authenticate(),
		productController.addProduct.bind(productController),
	);

	productsRouter.get(
		"/products/:productId/",
		productController.getProduct.bind(productController),
	);

	productsRouter.put(
		"/products/:productId/",
		tokenController.authenticate(),
		productController.editProduct.bind(productController),
	);

	return productsRouter;
};
