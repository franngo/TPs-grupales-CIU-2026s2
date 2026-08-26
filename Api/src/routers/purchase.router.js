import express from "express";

export const purchaseRouter = (purchaseController) => {
	const purchaseRouter = express.Router();

	purchaseRouter.post(
		"/purchase/",
		// requiere un usuario autenticado
		// tokenController.checkRole("user"),
		purchaseController.purchase.bind(purchaseController),
	);

	return purchaseRouter;
};
