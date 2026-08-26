import express from "express";

export const cartRouter = (cartController) => {
	const cartRouter = express.Router();

	cartRouter.get("/", cartController.getUserCart.bind(cartController));
	cartRouter.put("/", cartController.updateUserCart.bind(cartController));
	cartRouter.delete("/:id", cartController.deleteProductUserCart.bind(cartController));

	return cartRouter;
};
