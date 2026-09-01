import { toUserDTO, toSimpleUserDTO, toProductPageDTO } from "../dtos/dtos.js";
import { errorSimple } from "../errores/errores.js";

export class UserController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	};
    
	async getUsers(req, res) {
		 const userReal = await this.mercadoLibreService.getUser(req.user.id);
         res.status(200).json(toUserDTO(userReal));
	};

	async getUser(req,res){
		const idABuscar = req.params.userId;

		try {
			const user = await this.mercadoLibreService.getUser(idABuscar);
        	res.status(200).json(toSimpleUserDTO(user));
		} catch {
			res.status(404).json(errorSimple(404,"User not found"));
		}
	};

	async getUserProducts(req,res){
		const userId = req.params.userId;
    	const pageNumber = Number(req.query.pageNumber);

		try {
			const productosPage = await this.mercadoLibreService. getProductsByUser(userId, pageNumber);
			res.status(200).json(toProductPageDTO(productosPage));
		} catch {
			res.status(404).json(errorSimple(404,"User not found"));
		}
	};
}   
