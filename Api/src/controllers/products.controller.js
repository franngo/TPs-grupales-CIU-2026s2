import { toProductDTO, toSimpleProductDTO, toUserDTO } from "../dtos/dtos.js";
import { errorSimple, errorDetallado } from "../errores/errores.js";

export class ProductsController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	};

	getAllProducts(req, res) {
		const page = req.query.page ? Number(req.query.page) : 1;
		const products = this.mercadoLibreService.getAllProducts(page);
		
		const productsDTO = {
			...products,
			items: products.items.map(toProductDTO),
		};
		res.status(200).json(productsDTO);
	} 
    
	addProduct(req, res) {
		const categoryId = req.body.categoryId;

		try {
			const userId = req.user.id;
			const category = this.mercadoLibreService.getCategory(categoryId);

			const draftProduct = {
				title: req.body.title,
				description: req.body.description,
				price: req.body.price,
				images: req.body.images,
				stock: req.body.stock,
				characteristics: req.body.characteristics,
				category: category,
				shipping: req.body.shipping,
			};
		
			const product = this.mercadoLibreService.addProduct(userId, draftProduct);
			res.status(201).json(toProductDTO(product));

		} catch (error) {
			errorSimple(res, 400, error.message); //¿o 404? Hace sentido tirar un 404, pero el swagger solo dice 401 y 400...
		}
	};

	getProduct(req, res) {
		const idProduct = req.params.productId;
		try {
			const product = this.mercadoLibreService.getProduct(idProduct);
			res.status(200).json(toProductDTO(product));
		} catch (error) {			
			errorSimple(res, 404, error.message);
		}
	};

	editProduct(req,res) {
		const productId = req.params.productId;

		try {
			const userId = req.user.id;
			const category = this.mercadoLibreService.getCategory(req.body.categoryId);

			const draftProduct = {
				title: req.body.title,
				description: req.body.description,
				price: req.body.price,
				images: req.body.images,
				stock: req.body.stock,
				characteristics: req.body.characteristics,
				category: category,
				shipping: req.body.shipping,
			};

			const product = this.mercadoLibreService.editProduct(userId, productId, draftProduct);
			res.status(200).json(toProductDTO(product));

		} catch (error) {
			let productException = {
				name: "ProductException",
				status: 404,
				json: {
					error: 404,
					mensaje: "El producto no fue encontrado"
				}
			};

			if (error.name === "ProductException" && error.message === "Not allowed.") {
				productException = {
					name: "ProductException",
					status: 403,
					json: {
						error: 403,
						mensaje: "No tenes permisos para modificar el producto porque no sos el dueño de este"
					}
				}
			}

			const categoryException = {
				name: "CategoryException",
				status: 404,
				json: { 
					error: 404,
					mensaje: "La categoría no existe"
				}
			};

			errorDetallado(res, error.name, [productException, categoryException]);
		}
	};

	//Devuelve la lista de productos relacionados al producto dado.
	//Devuelve una lista de SimpleProductDTO
	getRelatedProducts(req, res){
		const prodId = req.params.productId;

		try {
			const relProds = this.mercadoLibreService.getRelatedProducts(prodId);
			const simpleProds = relProds.map(toSimpleProductDTO); 
			res.status(200).json(simpleProds); 
		} catch(error) {		
			errorSimple(res, 404, error.message);
		}
	};

	//Conmuta el estado de "like" del usuario loggeado respecto de un producto dado (lo saca o lo mete de su lista de likedProducts).
	//Devuelve un UserDTO (que es el del usuario loggeado).
	updateLike(req, res) {
		const userId = req.user.id;
		const prodId = req.params.productId;

		try {
			const user = this.mercadoLibreService.toggleLike(userId, prodId);
			res.status(200).json(toUserDTO(user));
		} catch(error) {
			errorSimple(res, 404, error.message);			
		}
	};

	//Agrega una pregunta dada sobre el producto dado. El usuario loggeado NO puede ser el dueño de dicho producto.
	//Devuelve un ProductDTO (que es el del producto sobre el cual se agregó una pregunta).
	addQuestion(req, res) {
		const userId = req.user.id; 
		const prodId = req.params.productId;
		const text = req.body.text;

		try {
			const prod = this.mercadoLibreService.addQuestion(userId, prodId, text);
			res.status(201).json(toProductDTO(prod));
		} catch(error) {
			const errorName = error.name;

			// Error de usuario no encontrado
			const userException = {
				name: "UserException",
				status: 404,
				json: { 
					error: 404,
					mensaje: error.message
				},
			}			

			// Error de producto no encontrado
			const productException = {
				name: "ProductException",
				status: 404,
				json: { 
					error: 404,
					mensaje: error.message
				},
			}

			// Error derivado de que el usuario que realiza la pregunta es el dueño del producto (se pregunta a sí mismo)
			const questionException = {
				name: "QuestionException",
				status: 403,
				json: { 
					error: 403,
					mensaje: error.message
				},
			}

			errorDetallado(res, errorName, [userException, productException, questionException]);
		}
	};

	//Responde la pregunta dada sobre el producto dado. El usuario loggeado DEBE ser el dueño de dicho producto.
	//Devuelve un ProductDTO (que es el producto sobre el cual se respondió la pregunta)
	answerQuestion(req, res) {
		const userId = req.user.id;
		const prodId = req.params.productId;
		const questionId = req.params.questionId;
		const text = req.body.text;

		try {
			const prod = this.mercadoLibreService.addAnswer(userId, prodId, questionId, text);
			res.status(200).json(toProductDTO(prod));	
		} catch(error) {
			const errorName = error.name;

			// Error de usuario no encontrado
			const userException = {
				name: "UserException",
				status: 404,
				json: { 
					error: 404,
					mensaje: error.message
				},
			}			

			// Error de producto no encontrado
			const productException = {
				name: "ProductException",
				status: 404,
				json: { 
					error: 404,
					mensaje: error.message
				},
			}

			// Error derivado de que, o bien la pregunta no existe, o bien el usuario que añade la respuesta NO es el dueño del producto (responde una pregunta que no le corresponde).
			const questionException = {
				name: "QuestionException",
				status: 403,
				json: { 
					error: 403,
					mensaje: error.message
				},
			}			

			errorDetallado(res, errorName, [userException, productException, questionException]);				
		}
	}
}
