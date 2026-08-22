// import { constante_a_importar } from "../dtos/dtos.js"

class UserController {
    constructor(mercadoLibreService) {
        this.mercadoLibreService = mercadoLibreService;
    }

    getTest(req, res) {
        console.log("Funciona el User Controller.");
    }
}

export default UserController;