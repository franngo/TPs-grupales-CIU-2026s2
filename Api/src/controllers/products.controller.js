import { 
	toProductDTO,
	toSimpleProductDTO,
	toUserDTO,
} from "../dtos/dtos.js";

import { errorDetallado } from "../errores/errores.js";

import { addProductSchema } from "../schemas/products.schemas.js";

export class ProductsController {
	constructor(mercadoLibreService,tokenController) {
		this.mercadoLibreService = mercadoLibreService;
		this.tokenController = tokenController;
	}

	//Devuelve la lista de productos relacionados al producto dado.
	//Devuelve una lista de SimpleProductDTO
	getRelatedProducts(req, res) {
		const prodId = req.params.productId;

		try {
			const relProds = this.mercadoLibreService.getRelatedProducts(prodId);
			const simpleProds = relProds.map(toSimpleProductDTO); 
			res.status(200).json(simpleProds); 
		} catch(error) {
			const errorName = error.name;

			// Error de producto no encontrado

			/*
			if (errorName === "ProductException") {
				res.status(404).json({ error: `No se pudieron obtener los productos relacionados al producto con id ${prodId} porque este no existe.` });
			}
			*/

			const productException = {
				name: "ProductException",
				status: 404,
				json: { error: `No se pudieron obtener los productos relacionados al producto con id ${prodId} porque este no existe.` },
			}

			errorDetallado(res, errorName, [productException]);
		}
	}

	//Conmuta el estado de "like" del usuario loggeado respecto de un producto dado (lo saca o lo mete de su lista de likedProducts).
	//Recibimos prodId como path parameter
	//Devuelve un UserDTO (que es el del usuario loggeado).
	updateLike(req, res) {

		const userId = req.user.id; //id del usuario relacionado al token provisto

		const prodId = req.params.productId;

		try {
			const user = this.mercadoLibreService.toggleLike(userId, prodId);
			res.status(200).json(toUserDTO(user));
		} catch(error) {
			const errorName = error.name;

			/*
			// Error de usuario no encontrado
			if (errorName === "UserException") {
				res.status(404).json({ error: `No existe el usuario de id ${userId}` });
			}

			// Error de producto no encontrado
			if (errorName === "ProductException") {
				res.status(404).json({ error: `No existe el producto de id ${prodId}` });
			}
				*/

			const userException = {
				name: "UserException",
				status: 404,
				json: { error: `No existe el usuario de id ${userId}` },
			}			

			const productException = {
				name: "ProductException",
				status: 404,
				json: { error: `No existe el producto de id ${prodId}` },
			}

			errorDetallado(res, errorName, [userException, productException]);			
		}
	}

	//Recibimos prodId como path parameter
	/*
	Recibimos un body así:
	{
  		"text": "texto con la pregunta"
	}
	*/
	//Devuelve un ProductDTO (que es el del producto sobre el cual se agregó una pregunta).
	addQuestion(req, res) {

		const userId = req.user.id; //id del usuario relacionado al token provisto

		const prodId = req.params.productId;

		const text = req.body.text;

		try {
			const prod = this.mercadoLibreService.addQuestion(userId, prodId, text);
			res.status(201).json(toProductDTO(prod));
		} catch(error) {
			const errorName = error.name;

			/*
			// Error de usuario no encontrado
			if (errorName === "UserException") {
				res.status(404).json({ error: `No existe el usuario de id ${userId}` });
			}

			// Error de producto no encontrado
			if (errorName === "ProductException") {
				res.status(404).json({ error: `No existe el producto de id ${prodId}` });
			}

			// Error derivado de que el usuario que realiza la pregunta es el dueño del producto (se pregunta a sí mismo)
			if (errorName === "QuestionException") {
				res.status(403).json({ error: `El usuario de id ${userId} es dueño del producto de id ${prodId}, por lo que no puede realizar preguntas sobre este.` });
			}
			*/

			const userException = {
				name: "UserException",
				status: 404,
				json: { error: `No existe el usuario de id ${userId}` },
			}			

			const productException = {
				name: "ProductException",
				status: 404,
				json: { error: `No existe el producto de id ${prodId}` },
			}

			const questionException = {
				name: "QuestionException",
				status: 403,
				json: { error: `El usuario de id ${userId} es dueño del producto de id ${prodId}, por lo que no puede realizar preguntas sobre este.` },
			}			

			errorDetallado(res, errorName, [userException, productException, questionException]);					
		}
	}

	//Recibimos prodId y questionId como path parameters
	/*
	Recibimos un body así:
	{
  		"text": "texto con la respuesta"
	}
	*/
	//Devuelve un ProductDTO
	answerQuestion(req, res) {

		const userId = req.user.id; //id del usuario relacionado al token provisto

		const prodId = req.params.productId;
		const questionId = req.params.questionId;

		const text = req.body.text;

		try {
			const prod = this.mercadoLibreService.addAnswer(userId, prodId, questionId, text);
			res.status(200).json(toProductDTO(prod));	
		} catch(error) {
			const errorName = error.name;

			/*
			// Error de usuario no encontrado
			if (errorName === "UserException") {
				res.status(404).json({ error: `No existe el usuario de id ${userId}` });
			}

			// Error de producto no encontrado
			if (errorName === "ProductException") {
				res.status(404).json({ error: `No existe el producto de id ${prodId}` });
			}

			// Error derivado de que, o bien la pregunta no existe, o bien el usuario que añade la respuesta NO es el dueño del producto (responde una pregunta que no le corresponde).
			if (errorName === "QuestionException") {
				res.status(403).json({ error: `O bien la pregunta de id ${questionId} no existe, o bien el usuario de id ${userId} no es dueño del producto de id ${prodId}, por lo que no puede responder la pregunta de id ${questionId}` });
			}
			*/

			const userException = {
				name: "UserException",
				status: 404,
				json: { error: `No existe el usuario de id ${userId}` },
			}			

			const productException = {
				name: "ProductException",
				status: 404,
				json: { error: `No existe el producto de id ${prodId}` },
			}

			const questionException = {
				name: "QuestionException",
				status: 403,
				json: { error: `O bien la pregunta de id ${questionId} no existe, o bien el usuario de id ${userId} no es dueño del producto de id ${prodId}, por lo que no puede responder la pregunta de id ${questionId}` },
			}			

			errorDetallado(res, errorName, [userException, productException, questionException]);				
		}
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
	
