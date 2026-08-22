// import { constante_a_importar } from "../dtos/dtos.js"

class SearchController {
    constructor(mercadoLibreService) {
        this.mercadoLibreService = mercadoLibreService;
    }

    getTest(req, res) {
        console.log("Funciona el Search Controller.");
    }
}

export default SearchController;