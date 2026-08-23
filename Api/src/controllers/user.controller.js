// import { constante_a_importar } from "../dtos/dtos.js"

export class UserController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	getTest(req, res) {
		console.log("Funciona el User Controller.");
		res.json({ "prueba": "probando!!!!"});
	}
}
