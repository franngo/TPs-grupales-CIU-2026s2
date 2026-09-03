import { purchaseBodySchema } from "../schemas/purchase.schemas.js";
import { errorDetallado } from "../errores/errores.js";

export class PurchaseController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	purchase(req, res) {
		try {
			const userId = req.user.id;
			this.mercadoLibreService.purchase(userId, req.body);

			res.status(201).json({
				message: "Purchase created successfully",
			});
		} catch (error) {
			const purchaseException = {
				name: "PurchaseException",
				status: 409,  // El swagger no dice 409, pero nos hace todo el sentido tirar un 409...
				json: { error: "No se pudo realizar la compra porque el carrito esta vacío o alguno de los productos no tiene stock suficiente." },
			};
			
			const userException = {
				name: "UserException",
				status: 404,
				json: {	error: `No existe el usuario de id ${req.user.id}.` },
			};

			errorDetallado(res, error.name, [purchaseException, userException]);
		}
	};
}
