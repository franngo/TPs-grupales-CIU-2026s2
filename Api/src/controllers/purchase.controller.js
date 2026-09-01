
export class PurchaseController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	purchase(req, res) {
		try {
			const userId = req.user?.id;
			this.mercadoLibreService.purchase(userId, req.body);

			res.status(201).json({
				message: "Purchase created successfully",
			});
		} catch (error) {
			return res.status(400).json({
				message: "Error creating purchase",
			});
		}
	}
}
