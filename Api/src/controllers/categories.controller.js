import { toCategoryDTO, toProductPageDTO } from "../dtos/dtos.js"
import { errorSimple } from "../errores/errores.js";

export class CategoriesController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	};

	getCategories(req, res) {
		const categories = this.mercadoLibreService.getAllCategories();
		const categoriesDTO = categories.map(toCategoryDTO);
		res.status(200).json(categoriesDTO);
	};

	getCategoriesById(req, res) {
		const categoryId = req.params.id;
		const pageNumber = req.query.page ? Number(req.query.page) : 1;
		const productsPage = this.mercadoLibreService.getProductsByCategory(categoryId, pageNumber);

		if (productsPage.amountOfElements === 0 || productsPage.amountOfPages === 0) {
			return errorSimple(res, 404, "La categoría no fue encontrada.");
		}

		res.status(200).json(toProductPageDTO(productsPage));
	};
}
