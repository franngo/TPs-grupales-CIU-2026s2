// import { constante_a_importar } from "../dtos/dtos.js"

import { userToDto } from "../dtos/dtos";

export class UserController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	}

	getUsers(req, res) {
		/*
		  Sin el tokenService no avanzo
		*/ 
	}
    
	/*
	
	  Obtiene el usuario actualmente logueado
	*/
	getUser(req, res) {
		
        const userId = req.params.userId;

        const user = this.mercadoLibreService.getUser(userId);
		const usuarioADevolver = userToDto(user)

        res.json(user);
    }
    /*
	  Devuelve los productos del usuario
	*/ 
	getUserProducts(req,res){
		const userId = req.params.userId;
		  this.mercadoLibreService.getProductsByUser(userId)
	}
}

export default UserController;
