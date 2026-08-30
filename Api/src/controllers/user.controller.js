import {
	errorToDto,
	toUserDTO,
	toSimpleUserDTO,
	toProductPageDTO,
} from "../dtos/dtos.js";

export class UserController {
	constructor(mercadoLibreService,tokenController) {
		this.mercadoLibreService = mercadoLibreService;
		this.tokenController=tokenController;
	}
    
	//IMPLEMENTAR!!!!
	getUsers(req, res) {
		
		 //const user = req.user;
		 const userReal = this.mercadoLibreService.getUser(req.user.id)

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
		
				res.status(404).json(errorSimple(404,"User not found"))
		}
	}

	getUserProducts(req,res){


	const userId = req.params.userId
    const pageNumber = Number(req.query.pageNumber);


	try{

	const productosPage = this.mercadoLibreService. getProductsByUser(userId,pageNumber)

	const responseData = toProductPageDTO(productosPage)

	res.status(200).json(responseData)

	} catch (error){
		res.status(404).json(errorSimple(404,"User not found"))
	}
}
}   
	
export default UserController;

