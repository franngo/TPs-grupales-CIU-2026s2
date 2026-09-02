import {
	errorToDto,
	toUserDTO,
	toSimpleUserDTO,
	toProductPageDTO,
} from "../dtos/dtos.js";

export class UserController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
		
	}
    
	getUsers(req, res) {
		
		 try{
		 const userReal =  this.mercadoLibreService.getUser(req.user.id)

         const responseData = toUserDTO(userReal);

         res.json(responseData);
		 }
		catch(error){
			res.status(401).json(errorSimple(401,"Unauthorized - User not authenticated"))
		}		
	}

	async getUser(req,res){
		const idABuscar = req.params.userId
		try {

			const user = await this.mercadoLibreService.getUser(idABuscar)

        	const responseData = toSimpleUserDTO(user);

        	res.json(responseData);
		} catch (error){
		
				res.status(404).json(errorSimple(404,"User not found"))
		}
	}

	async getUserProducts(req,res){


	const userId = req.params.userId
    const pageNumber = Number(req.query.pageNumber);


	try{

	const productosPage = await this.mercadoLibreService. getProductsByUser(userId,pageNumber)

	const responseData = toProductPageDTO(productosPage)

	res.status(200).json(responseData)

	} catch (error){
		res.status(404).json(errorSimple(404,"User not found"))
	}
}
}   
	
export default UserController;

