// import { constante_a_importar } from "../dtos/dtos.js"
import { purchaseBodySchema } from "../schemas/purchase.schemas.js";

export class PurchaseController {
	constructor(mercadoLibreService,tokenController) {
		this.mercadoLibreService = mercadoLibreService;
		this.tokenController = tokenController;
	}

	async purchase(req, res) {
		try {
			const validatedData = await purchaseBodySchema.validate(req.body, {
				abortEarly: false,
			});

			// El userId tiene que esta autenticado  (req.user.id) !!!!
			const userId = req.user?.id;

			this.mercadoLibreService.purchase(userId, validatedData);

			res.status(201).json({
				message: "Purchase created successfully",
			});
		} catch (error) {
			if (error.name === "ValidationError") {
				return res.status(400).json({
					message: "Invalid request data",
				});
			}
			return res.status(400).json({
				message: "Error creating purchase",
			});
		}
	}
}
