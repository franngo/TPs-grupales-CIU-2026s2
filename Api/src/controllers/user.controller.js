import { toUserDTO, toSimpleUserDTO, toProductPageDTO } from "../dtos/dtos.js";
import { errorSimple } from "../errores/errores.js";

export class UserController {
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
	};
    
	getUsers(req, res) {
		try {
			const userReal = this.mercadoLibreService.getUser(req.user.id);
			res.status(200).json(toUserDTO(userReal));
		} catch (error) {
			errorSimple(res, 404, error.message);
		}
	};

	getUser(req,res){
		const idABuscar = req.params.userId;

		try {
			const user = this.mercadoLibreService.getUser(idABuscar);
      		res.status(200).json(toSimpleUserDTO(user));
		} catch (error) {
			errorSimple(res, 404, error.message);
		}
	};

	getUserProducts(req,res){
		const userId = req.params.userId;
    	const page = req.query.page ? Number(req.query.page) : 1;

		try {
      		const userRequerido = this.mercadoLibreService.getUser(userId);
			const productosPage = this.mercadoLibreService.getProductsByUser(userRequerido.id, page);
			res.status(200).json(toProductPageDTO(productosPage));
		} catch (error) {
			errorSimple(res, 404, error.message);
		}
	};
}   
