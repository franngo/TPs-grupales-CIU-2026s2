import { toCartDTO } from "../dtos/dtos.js";
import { errorSimple } from "../errores/errores.js";

export class CartController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	};

	getUserCart(req, res) {
		const userID   = req.user.id;
		const userCart = this.mercadoLibreService.getCart(userID);
		res.status(200).json(toCartDTO(userCart));
	};

	updateUserCart(req, res) {
		const userID = req.user.id;
		const { productId, amount } = req.body;

		try {
			const updatedUserCart = this.mercadoLibreService.updateItemCart(userID, productId, amount);
			res.status(200).json(toCartDTO(updatedUserCart));
		} catch (error) {
			errorSimple(res, 404, error.message);
		}
	};

	deleteProductUserCart(req, res) {
		const userID    = req.user.id;
		const productId = req.params.productId;

		try {
			const updatedUserCart = this.mercadoLibreService.deleteItemFromCart(userID, productId);
			res.status(200).json(toCartDTO(updatedUserCart));
		} catch (error) {
			errorSimple(res, 404, error.message);
		}
	};
}
