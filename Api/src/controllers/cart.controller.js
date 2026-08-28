import { toCartDTO } from "../dtos/dtos.js";

export class CartController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	getUserCart(req, res) {
		const userID = req.get('user-id');

		try {
			const userCart = this.mercadoLibreService.getCart(userID);
			return res.status(200).json(toCartDTO(userCart));
		} catch {
			return res.status(401).json({ error: 'Unauthorized.' });
		}
	}

	updateUserCart(req, res) {
		const userID = req.get('user-id');
		const { productId, amount } = req.body;

		if (!userID) {
			return res.status(401).json({ error: 'Unauthorized.' });
		}

		if (!productId || amount === undefined) {
			return res.status(400).json({ error: 'Invalid data.' });
		}

		try {
			this.mercadoLibreService.getUser(userID);
		} catch {
			return res.status(401).json({ error: 'Unauthorized.' });
		}

		try {
			const updatedUserCart = this.mercadoLibreService.updateItemCart(userID, productId, amount);
			return res.status(200).json(toCartDTO(updatedUserCart));
		} catch {
			return res.status(404).json({ error: 'Product not found.' });
		}
	}

	deleteProductUserCart(req, res) {
		const userID = req.get('user-id');
		const productId = req.params.productId;

		try {
			const updatedUserCart = this.mercadoLibreService.deleteItemFromCart(userID, productId);
			return res.status(200).json(toCartDTO(updatedUserCart));
		} catch {
			return res.status(401).json({ error: 'Unauthorized.' });
		}
	}
}
