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
	toProductPageDTO
} from "../dtos/dtos.js";

export class SearchController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	searchProducts(req, res) {

		const text = req.query.text ?? "";
		const pageNumber = Number(req.query.pageNumber ?? 1);

		console.log(text);
		console.log(pageNumber);

		try {
			console.log(text);
			console.log(pageNumber);

			const prodsPage = this.mercadoLibreService.searchProducts(text, pageNumber);
			res.status(200).json(toProductPageDTO(prodsPage)); 


		} catch(error) {
			const errorName = error.name;

			console.log("oh, no!!!")
		}

	}
}
