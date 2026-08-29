import { 
	toCartDTO,
	toCategoryDTO,
	toCharacteristicDTO,
	toItemDTO,
	toPaymentDTO,
	toProductDTO,
	toSimpleProductDTO,
	toPurchaseHistoryDTO,
	toQuestionDTO,
	toShippingDTO,
	toSaleHistoryDTO,
	toUserDTO,
	toSimpleUserDTO,
} from "../dtos/dtos.js";

export class ProductsController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	getAllProducts(req, res) {
		try {
			const page = req.query.page ? Number(req.query.page) : 1;

			if(!Number.isInteger(page) || page < 1){
				return res.status(400).json(
					{error:`Not valid page`}
				);
			}

			const products = this.mercadoLibreService.getAllProducts(page);
			
			const productsDTO = {
				...products,
				items: products.items.map(toProductDTO),
			};

			res.status(200).json(productsDTO);

		} catch (error) {
			console.error(error);

			res.status(400).json(
				{error:`Not valid page`}
			);
		}
	}

	// addProduct(req, res) {
	// 	try {
	// 		const page = req.query.page ? Number(req.query.page) : 1;

	// 		if(!Number.isInteger(page) || page < 1){
	// 			return res.status(400).json(
	// 				{error:`Not valid page`}
	// 			);
	// 		}

	// 		const products = this.mercadoLibreService.getAllProducts(page);
			
	// 		res.status(200).json(products);

	// 	} catch (error) {
	// 		res.status(400).json(
	// 			{error:`Not valid page`}
	// 		);
	// 	}
	// }

	// getProduct

	// editProduct

}
