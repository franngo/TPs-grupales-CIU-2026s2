import { toProductPageDTO } from "../dtos/dtos.js";

export class SearchController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	};

	searchProducts(req, res) {
		const q = req.query.q;
		const page = req.query.page ? Number(req.query.page) : 1;
		const prodsPage = this.mercadoLibreService.searchProducts(q, page);

		res.status(200).json(toProductPageDTO(prodsPage)); 
	};
}
