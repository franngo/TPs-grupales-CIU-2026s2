import express from "express";
import { purchaseBodySchema } from "../schemas/purchase.schemas.js";
import { validateSchema } from "../middlewares/validate.schema.js";

export const purchaseRouter = (purchaseController, tokenController) => {
	const purchaseRouter = express.Router();

	purchaseRouter.post(
		"/purchase/",
		tokenController.authenticate(),
		validateSchema(purchaseBodySchema),
		purchaseController.purchase.bind(purchaseController),
	);

	return purchaseRouter;
};