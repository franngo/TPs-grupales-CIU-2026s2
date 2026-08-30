import express from "express";
import { verifyToken } from '../middlewares/auth.middleware.js';
import { validateBody } from '../middlewares/validate.middleware.js';
import { updateCartSchema } from '../schemas/cart.schema.js';

export const cartRouter = (cartController) => {
	const cartRouter = express.Router();

	cartRouter.use(verifyToken);

	cartRouter.get("/", cartController.getUserCart.bind(cartController));
	cartRouter.put("/", validateBody(updateCartSchema), cartController.updateUserCart.bind(cartController));
	cartRouter.delete("/:productId", cartController.deleteProductUserCart.bind(cartController));

	return cartRouter;
};
