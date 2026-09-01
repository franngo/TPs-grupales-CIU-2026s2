import { toCategoryDTO, toProductPageDTO } from "../dtos/dtos.js"
import { errorSimple } from "../errores/errores.js";

export class CategoriesController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	};

	getCategories(req, res) {
		const categories = this.mercadoLibreService.getAllCategories();
		const categoriesDTO = categories.map(toCategoryDTO);
		return res.status(200).json(categoriesDTO);
	};

	getCategoriesById(req, res) {
		const categoryId = req.params.id;
		const pageNumber = parseInt(req.query.page, 10) || 1;
		const productsPage = this.mercadoLibreService.getProductsByCategory(categoryId, pageNumber);

		if (pageNumber > productsPage.amountOfPages || productsPage.amountOfElements === 0) {
			return res.status(404).json(errorSimple(404, "Category not found or Invalid Page"));
		}

		return res.status(200).json(toProductPageDTO(productsPage));
	};
}
