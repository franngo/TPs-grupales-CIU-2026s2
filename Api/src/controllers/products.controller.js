// import { constante_a_importar } from "../dtos/dtos.js"

export class ProductsController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	//Devuelve una lista de SimpleProductDTO (porque está declarado así en el Swagger)
	getRelatedProducts(req, res) {
		const id = req.params.productId;
		try {
			const relProds = this.mercadoLibreService.getRelatedProducts(id);
			//const simpleProds = relProds.map(productToSimpleDto);
			//cambiarlo por que devuelva simpleProds
			res.status(200).json( { 
				"relatedProducts" : relProds,
			});
		} catch(error) {
			res.status(404).json({ error: `No se pudieron obtener los productos relacionados al producto ${id}` });
		}
	}

	//const prod = this.mercadoLibreService.getProduct(id);

	getTest2(req, res) {
		//LOGIN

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
		//LOGIN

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
		//LOGIN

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
