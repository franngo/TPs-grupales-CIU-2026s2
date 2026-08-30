import express from "express";

export const purchaseRouter = (purchaseController, tokenController) => {
	const purchaseRouter = express.Router();

	purchaseRouter.post(
		"/purchase/",
		tokenController.authenticate(),
		purchaseController.purchase.bind(purchaseController),
	);

	return purchaseRouter;
};