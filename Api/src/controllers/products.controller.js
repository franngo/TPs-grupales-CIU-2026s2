// import { constante_a_importar } from "../dtos/dtos.js"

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
			if (errorName === "ProductException") {
				res.status(404).json({ error: `No se pudieron obtener los productos relacionados al producto con id ${prodId} porque este no existe.` });
			}
		}
	}

	//Conmuta el estado de "like" del usuario loggeado respecto de un producto dado (lo saca o lo mete de su lista de likedProducts).
	//Recibimos prodId como path parameter
	//Devuelve un UserDTO (que es el del usuario loggeado).
	updateLike(req, res) {
		//VERIFICACIÓN DE LOGIN (se obtiene el id del usuario en base al token de la petición)
		//Si falla, lanzaríamos un 401.
		//Se realiza la verificación de login en tokenController.checkRole("user");

		const userId = "u_1"; //hardcodeado por ahora. Remplazar por el id del usuario del token ya validado.

		//Se asume la existencia de req.user

		const prodId = req.params.productId;

		try {
			const user = this.mercadoLibreService.toggleLike(userId, prodId);
			res.status(200).json(toUserDTO(user));
		} catch(error) {
			const errorName = error.name;

			// Error de usuario no encontrado
			if (errorName === "UserException") {
				res.status(404).json({ error: `No existe el usuario de id ${userId}` });
			}

			// Error de producto no encontrado
			if (errorName === "ProductException") {
				res.status(404).json({ error: `No existe el producto de id ${prodId}` });
			}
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
		//VERIFICACIÓN DE LOGIN (se obtiene el id del usuario en base al token de la petición)
		//Si falla, lanzaríamos un 401.
		//Se realiza la verificación de login en tokenController.checkRole("user");

		const userId = "u_1"; //hardcodeado por ahora. Remplazar por el id del usuario del token ya validado.

		//Se asume la existencia de req.user

		const prodId = req.params.productId;

		//falta verificación de los datos recibidos. Se hace con yup o zod. En caso de error, debemos tirar un 400.

		const text = req.body.text;

		try {
			const prod = this.mercadoLibreService.addQuestion(userId, prodId, text);
			res.status(201).json(toProductDTO(prod));
		} catch(error) {
			const errorName = error.name;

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
		//VERIFICACIÓN DE LOGIN (se obtiene el id del usuario en base al token de la petición)
		//Si falla, lanzaríamos un 401.
		//Se realiza la verificación de login en tokenController.checkRole("user");

		const userId = "u_2"; //hardcodeado por ahora. Remplazar por el id del usuario del token ya validado.

		//Se asume la existencia de req.user

		const prodId = req.params.productId;
		const questionId = req.params.questionId;

		//falta verificación de los datos recibidos. Se hace con yup o zod. En caso de error, debemos tirar un 400.

		const text = req.body.text;

		try {
			const prod = this.mercadoLibreService.addAnswer(userId, prodId, questionId, text);
			res.status(200).json(toProductDTO(prod));	
		} catch(error) {
			const errorName = error.name;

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
		}
	}

}
