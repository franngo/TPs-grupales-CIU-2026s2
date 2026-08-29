import { toUserDTO } from "../dtos/dtos.js";

export class UserController {
	constructor(mercadoLibreService,tokenController) {
		this.mercadoLibreService = mercadoLibreService;
		this.tokenController=tokenController;
	}
    
	//IMPLEMENTAR!!!!
	getUsers(req, res) {
		
		 const user = req.user;

         const responseData = toUserDTO(user);

         res.json(responseData);
		
	}
	getUser(req,res){
		const user = req.user;

         const responseData = toUserDTO(user);

         res.json(responseData);
		
	}
	getUserProducts(req,res){}
    /*
	
	getUser(req, res) {
		
        const userId = req.params.userId;

        const user = this.mercadoLibreService.getUser(userId);
		const usuarioADevolver = userToDto(user)

        res.json(user);
    }
    
	  Devuelve los productos del usuario
	
	getUserProducts(req,res){
		const userId = req.params.userId;
		  this.mercadoLibreService.getProductsByUser(userId)
	}
	*/
}

export default UserController;
