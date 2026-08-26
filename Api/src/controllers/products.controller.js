// import { constante_a_importar } from "../dtos/dtos.js"

export class ProductsController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	//Devuelve una lista de SimpleProductDTO (porque está declarado así en el Swagger)
	getRelatedProducts(req, res) {
		const prodId = req.params.productId;
		try {
			const relProds = this.mercadoLibreService.getRelatedProducts(prodId);
			//const simpleProds = relProds.map(productToSimpleDto);
			//cambiarlo por que devuelva simpleProds
			res.status(200).json( { 
				"relatedProducts" : relProds,
			});
		} catch(error) {
			res.status(404).json({ error: `No se pudieron obtener los productos relacionados al producto ${prodId}` });
		}
	}

	//const prod = this.mercadoLibreService.getProduct(id);
	//questionId

	//Conmuta el estado de "like" de un usuario respecto de un producto (lo saca o lo mete de su lista de likedProducts)
	getTest2(req, res) {
		//VERIFICACIÓN DE LOGIN (se obtiene el usuario en base al token de la petición)
		const user = {} //remplazar
		
		//Al no tener tipos, no puedo mapear distintos tipos de error a distintos responses de error.
		//Solución por ahora: try-catch anidado. Fijarse si hay algo mejor.

		try {
			//VERIFICACIÓN DE LOGIN (se obtiene el usuario en base al token de la petición)
			const user = {} //remplazar

			try {

			} catch(error) {
				res.status(404).json({ error: `No se pudieron obtener los productos relacionados al producto ${prodId}` });
			}

		} catch(error) {
			//error por no estar loggeado
			res.status(404).json({ error: `No se pudieron obtener los productos relacionados al producto ${prodId}` });
		}

		const prodId = req.params.productId;

		try {
			console.log("Funciona el Products Controller.");
			let a = this.mercadoLibreService.getProduct("p_1");
			res.json( { 
				"id" : a.id,
				"nombre" : a.title,
			});
		} catch(error) {
			res.status(404).json({ error: "Salió mal" });
		}
	}

	getTest3(req, res) {
		//VERIFICACIÓN DE LOGIN (se obtiene el usuario en base al token de la petición)

		try {
			console.log("Funciona el Products Controller.");
			let a = this.mercadoLibreService.getProduct("p_1");
			res.json( { 
				"id" : a.id,
				"nombre" : a.title,
			});
		} catch(error) {
			res.status(404).json({ error: "Salió mal" });
		}
	}

	getTest4(req, res) {
		//VERIFICACIÓN DE LOGIN (se obtiene el usuario en base al token de la petición)

		try {
			console.log("Funciona el Products Controller.");
			let a = this.mercadoLibreService.getProduct("p_1");
			res.json( { 
				"id" : a.id,
				"nombre" : a.title,
			});
		} catch(error) {
			res.status(404).json({ error: "Salió mal" });
		}
	}

}
