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

import { addProductSchema } from "../schemas/products.schemas.js";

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

	async addProduct(req, res) {
		try {
			const userId = req.user.id;

			const validatedData = await addProductSchema.validate(req.body, {
				abortEarly: false,
			});

			const category = this.mercadoLibreService.getCategory(req.body.categoryId,);

			const draftProduct = {
				title: validatedData.title,
				description: validatedData.description,
				price: validatedData.price,
				images: validatedData.images,
				stock: validatedData.stock,
				characteristics: validatedData.characteristics,
				category: category,
				shipping: validatedData.shipping,
			};
			
			const product = this.mercadoLibreService.addProduct(userId, draftProduct,);

			res.status(201).json(toProductDTO(product));

		} catch (error) {
			console.error(error);

			if (error.name === "ValidationError") {
				return res.status(400).json({
					error: "Invalid data.",
				});
			}

			if (error.name === "CategoryException") {
				return res.status(400).json({
					error: "Category not found.",
				});
			}

			return res.status(400).json({
				error: "Error creating product.",
			});
		}
	}

	getProduct(req, res) {
		try {
			const idProduct = req.params.productId;

			const product = this.mercadoLibreService.getProduct(idProduct);

			return res.status(200).json(toProductDTO(product));

		} catch (error) {
			console.error("ERROR:", error);

			return res.status(404).json({
				error: "Product not found.",
			});
		}
	} 

	async editProduct(req,res) {
		try {
			const userId = req.user.id;
			const productId = req.params.productId;

			const validatedData = await addProductSchema.validate(req.body, {
				abortEarly: false,
			});

			const category = this.mercadoLibreService.getCategory(validatedData.categoryId,);

			const draftProduct = {
				title: validatedData.title,
				description: validatedData.description,
				price: validatedData.price,
				images: validatedData.images,
				stock: validatedData.stock,
				characteristics: validatedData.characteristics,
				category: category,
				shipping: validatedData.shipping,
			};

			const product = this.mercadoLibreService.editProduct(userId, productId, draftProduct);

			return res.status(200).json(toProductDTO(product));

		} catch (error) {
			console.error("ERROR:", error);

			if (error.name === "ValidationError") {
				return res.status(400).json({
					error: "Invalid data.",
				});
			}

			if (error.name === "ProductException") {
				return res.status(404).json({
					error: "Product not found.",
				});
			}

			return res.status(400).json({
				error: "Invalid data.",
			});
		}
	}

}
