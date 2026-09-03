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
		const pageNumber = Number(req.query.page ?? 1);

		if (!Number.isInteger(pageNumber) || pageNumber < 1) {
			return errorSimple(res, 404, "Invalid page number"); // Para mi, en este caso debería ser un 400 y delegarselo al middleware.
		}

		const productsPage = this.mercadoLibreService.getProductsByCategory(categoryId, pageNumber);

		if (productsPage.amountOfElements === 0 || productsPage.amountOfPages === 0) {
			return errorSimple(res, 404, "Category not found");
		}

		res.status(200).json(toProductPageDTO(productsPage));
	};
}
