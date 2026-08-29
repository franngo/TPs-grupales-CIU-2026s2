import { errorToDto, toUserDTO } from "../dtos/dtos.js";

export class UserController {
	constructor(mercadoLibreService,tokenController) {
		this.mercadoLibreService = mercadoLibreService;
		this.tokenController=tokenController;
	}
    
	//IMPLEMENTAR!!!!
	getUsers(req, res) {
		
		 //const user = req.user;
		 const userReal = this.mercadoLibreService.getUser(req.user.userId)

         const responseData = toUserDTO(userReal);

         res.json(responseData);
		
	}
	getUser(req,res){
		const idABuscar = req.params.userId
		try {

		const user = this.mercadoLibreService.getUser(idABuscar)

         const responseData = toSimpleUserDTO(user);

         res.json(responseData);
		} catch (error){
			res.status(404).json(errorToDto(404,"User not found"))
		}
		
	}
	getUserProducts(req,res){}
	//me faltaria el dto de paginado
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
