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

		//Como searchProducts del service no tiene ningún throws declarado, no hago un try-catch

		const prodsPage = this.mercadoLibreService.searchProducts(text, pageNumber);
		res.status(200).json(toProductPageDTO(prodsPage)); 

	}
}
