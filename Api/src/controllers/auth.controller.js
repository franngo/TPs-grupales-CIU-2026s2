// import { constante_a_importar } from "../dtos/dtos.js"

export class AuthController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	getTest(req, res) {
		console.log("Funciona el Auth Controller.");
	}
}
