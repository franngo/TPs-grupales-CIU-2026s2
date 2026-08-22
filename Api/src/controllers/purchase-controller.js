// import { constante_a_importar } from "../dtos/dtos.js"

class PurchaseController {
    constructor(mercadoLibreService) {
        this.mercadoLibreService = mercadoLibreService;
    }

    getTest(req, res) {
        console.log("Funciona el Purchase Controller.");
    }
}

export default PurchaseController;