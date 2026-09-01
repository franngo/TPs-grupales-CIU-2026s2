import express from "express";
import { validateBody } from '../middlewares/validate.schema.js';
import { updateCartSchema } from '../schemas/cart.schema.js';

export const cartRouter = (cartController, tokenController) => {
	const cartRouter = express.Router();

	cartRouter.use(tokenController.authenticate());

	cartRouter.get(
		"/",
		cartController.getUserCart.bind(cartController)
	);

	cartRouter.put(
		"/",
		validateBody(updateCartSchema),
		cartController.updateUserCart.bind(cartController)
	);

	cartRouter.delete(
		"/:productId",
		cartController.deleteProductUserCart.bind(cartController)
	);

	return cartRouter;
};
