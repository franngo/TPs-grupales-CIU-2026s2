// import { constante_a_importar } from "../dtos/dtos.js"

export class ProductsController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	//Devuelve una lista de SimpleProductDTO
	getTest(req, res) {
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
