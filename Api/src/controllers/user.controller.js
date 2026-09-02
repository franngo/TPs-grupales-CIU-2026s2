import { toUserDTO, toSimpleUserDTO,toProductPageDTO } from "../dtos/dtos.js";
import { errorSimple } from "../errores/errores.js";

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
			
			errorSimple(res,401,"Unauthorized - User not authenticated")
		}		
	}

	getUser(req, res) {
     
        const idABuscar = req.params.userId;

		try {
			const user = this.mercadoLibreService.getUser(idABuscar);
			const responseData = toSimpleUserDTO(user);

			return res.json(responseData);
		} catch (error) {
			errorSimple(res,404, "User not found")
			
    }
}

	getUserProducts(req,res){

		const userId = req.params.userId
		const pageNumber = Number(req.query.pageNumber);

		try{

         const userRequerido = this.mercadoLibreService.getUser(userId);
		const productosPage =  this.mercadoLibreService.getProductsByUser(userRequerido.userId,pageNumber)

		const responseData = toProductPageDTO(productosPage)

		res.status(200).json(responseData)

		} catch (error){
			errorSimple(res,404,"User not found")
		}
}
}   
	
export default UserController;

