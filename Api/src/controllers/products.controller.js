// import { constante_a_importar } from "../dtos/dtos.js"

import { 
	cartToDto,
	categoryToDto,
	characteristicToDto,
	itemToDto,
	paymentToDto,
	productToDto,
	productToSimpleDto,
	purchaseHistoryToDto,
	questionToDto,
	shippingToDto,
	saleHistoryToDto,
	userToDto,
	userToSimpleDto,
} from "../dtos/dtos.js";

export class ProductsController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	//Devuelve una lista de SimpleProductDTO (porque está declarado así en el Swagger)
	getRelatedProducts(req, res) {
		const prodId = req.params.productId;

		try {
			const relProds = this.mercadoLibreService.getRelatedProducts(prodId);
			const simpleProds = relProds.map(productToSimpleDto); 
			res.status(200).json(simpleProds); 
		} catch(error) {
			res.status(404).json({ error: `No se pudieron obtener los productos relacionados al producto con id ${prodId}` });
		}
	}

	//Conmuta el estado de "like" de un usuario respecto de un producto (lo saca o lo mete de su lista de likedProducts)
	updateLike(req, res) {
		//Al no tener tipos, no puedo mapear distintos tipos de error a distintos responses de error.
		//Solución por ahora: try-catch anidado. Fijarse si hay algo mejor.
		const prodId = req.params.productId;

		try {
			//VERIFICACIÓN DE LOGIN (se obtiene el usuario en base al token de la petición)
			//¿obtendría su id o el usuario?
			//const user = this.mercadoLibreService.getUser("u_1")
			const userId = "u_1";

			try {
				//ahora sí, la operación en sí
				const user = this.mercadoLibreService.toggleLike(userId, prodId);
				res.status(200).json(userToDto(user));
			} catch(error) {
				res.status(404).json({ error: `No existe el producto de id ${prodId}` });
			}
		} catch(error) {
			//error por no estar loggeado
			res.status(401).json({ error: `No se puede realizar esta acción sin estar loggeado. Por favor, realice el login primero.` });
		}
	}

	//const prod = this.mercadoLibreService.getProduct(id);
	//prodId

	//Pendiente
	//Devuelve un ProductDTO
	addQuestion(req, res) {
		const prodId = req.params.productId;

		try {
			//VERIFICACIÓN DE LOGIN (se obtiene el usuario en base al token de la petición)
			const user = this.mercadoLibreService.getUser("u_1") //hardcodeado por ahora. Remplazar

			try {
				//ahora sí, la operación en sí

			} catch(error) {
				res.status(404).json({ error: `No se pudieron obtener los productos relacionados al producto ${prodId}` });
			}

		} catch(error) {
			//error por no estar loggeado
			res.status(401).json({ error: `No se puede realizar esta acción sin estar loggeado. Por favor, realice el login primero.` });
		}
	}

	//const prod = this.mercadoLibreService.getProduct(id);
	//prodId
	//questionId

	//Pendiente
	//Devuelve un ProductDTO
	answerQuestion(req, res) {
		const prodId = req.params.productId;
		const questionId = req.params.questionId;

		try {
			//VERIFICACIÓN DE LOGIN (se obtiene el usuario en base al token de la petición)
			const user = this.mercadoLibreService.getUser("u_1") //hardcodeado por ahora. Remplazar

			try {
				//ahora sí, la operación en sí

			} catch(error) {
				res.status(404).json({ error: `No se pudieron obtener los productos relacionados al producto ${prodId}` });
			}

		} catch(error) {
			//error por no estar loggeado
			res.status(401).json({ error: `No se puede realizar esta acción sin estar loggeado. Por favor, realice el login primero.` });
		}
	}

}
