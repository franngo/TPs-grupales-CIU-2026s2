// import { constante_a_importar } from "../dtos/dtos.js"

class CartController {
    constructor(mercadoLibreService) {
        this.mercadoLibreService = mercadoLibreService;
    }

    getTest(req, res) {
        console.log("Funciona el Cart Controller.");
    }
}

export default CartController;