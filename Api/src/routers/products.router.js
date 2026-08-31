import express from "express";
import { validateSchema } from "../middlewares/validate.schema.js";
import { addOrAnswerQuestionBodySchema } from "../schemas/product.schemas.js";

export const productsRouter = (productController, tokenController) => {
	const productsRouter = express.Router();

	productsRouter.get(
		"/:productId/related",
		productController.getRelatedProducts.bind(productController),
	);
	productsRouter.put(
		"/:productId/like",
		tokenController.authenticate(),
		productController.updateLike.bind(productController),
	);
	productsRouter.post(
		"/:productId/question",
		tokenController.authenticate(),
		validateSchema(addOrAnswerQuestionBodySchema),
		productController.addQuestion.bind(productController),
	);
	productsRouter.put(
		"/:productId/question/:questionId",
		tokenController.authenticate(),
		validateSchema(addOrAnswerQuestionBodySchema),
		productController.answerQuestion.bind(productController)
		
	);
	productsRouter.put(
		"/",
		productController.getAllProducts.bind(productController)
	);

	productsRouter.post(
		"/",
		tokenController.authenticate(),
		productController.addProduct.bind(productController),
	);

	productsRouter.get(
		"/:productId/",
		productController.getProduct.bind(productController),
	);

	productsRouter.put(
		"/:productId/",
		tokenController.authenticate(),
		productController.editProduct.bind(productController),
	);

	return productsRouter;
};
