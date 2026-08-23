import express from "express";

export const purchaseRouter = (purchaseController) => {
	const purchaseRouter = express.Router();

	purchaseRouter.get(
		"/users/",
		purchaseController.getTest.bind(purchaseController),
	);

	return purchaseRouter;
};
