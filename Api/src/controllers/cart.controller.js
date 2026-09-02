import { toCartDTO } from "../dtos/dtos.js";
import { errorSimple } from "../errores/errores.js";

export class CartController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	};

	async getUserCart(req, res) {
		const userID = req.user.id;

		try {
			const userCart = await this.mercadoLibreService.getCart(userID);
			return res.status(200).json(toCartDTO(userCart));
		} catch {
			return res.status(401).json(errorSimple(401, "Unauthorized"));
		}
	};

	async updateUserCart(req, res) {
		const userID = req.user.id;
		const { productId, amount } = req.body;

		try {
			const updatedUserCart = await this.mercadoLibreService.updateItemCart(userID, productId, amount);
			return res.status(200).json(toCartDTO(updatedUserCart));
		} catch {
			return res.status(404).json(errorSimple(404, "Product not found"));
		}
	};

	async deleteProductUserCart(req, res) {
		const userID = req.user.id;
		const productId = req.params.productId;

		try {
			const updatedUserCart = await this.mercadoLibreService.deleteItemFromCart(userID, productId);
			return res.status(200).json(toCartDTO(updatedUserCart));
		} catch {
			return res.status(401).json(errorSimple(401, "Unauthorized"));
		}
	};
}
