// import { constante_a_importar } from "../dtos/dtos.js"

class ProductsController {
    constructor(mercadoLibreService) {
        this.mercadoLibreService = mercadoLibreService;
    }

    getTest(req, res) {
        console.log("Funciona el Products Controller.");
    }
}

export default ProductsController;