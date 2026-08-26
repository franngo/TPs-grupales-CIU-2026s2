// import { constante_a_importar } from "../dtos/dtos.js"

import {cartDTO} from "../dtos/dtos.js";

export class CartController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	getUserCart(req, res) {
		const userID = req.headers['user-id'];
		let userCartDTO;

		try {
			const userCart = this.mercadoLibreService.getCart(userID);
			userCartDTO = cartDTO(userCart);
			return res.status(200).json(userCartDTO);
		} catch {
			return res.status(401).json({ error: 'Unauthorized.' });
		}
	}

	updateUserCart(req, res) {
		const userID = req.headers['user-id'];

		try {
			const { productId, amount } = req.body;
			const updatedUserCart = this.mercadoLibreService.updateItemCart(userID, productId, amount);

		} catch (UserException) {
			return res.status(404).json({ error: 'Unauthorized.' });
		}
	}

	deleteProductUserCart(req, res) {
		const userID = req.headers['user-id'];

	}
}
