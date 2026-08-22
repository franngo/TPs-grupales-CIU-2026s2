// import { constante_a_importar } from "../dtos/dtos.js"

class CategoriesController {
    constructor(mercadoLibreService) {
        this.mercadoLibreService = mercadoLibreService;
    }

    getTest(req, res) {
        console.log("Funciona el Categories Controller.");
    }
}

export default CategoriesController;