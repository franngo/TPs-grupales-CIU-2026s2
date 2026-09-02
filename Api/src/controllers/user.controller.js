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
    } catch {
     	 errorSimple(res, 401, "Unauthorized - User not authenticated")
    }
	};

	getUser(req,res){
		const idABuscar = req.params.userId;

		try {
			const user = this.mercadoLibreService.getUser(idABuscar);
      res.status(200).json(toSimpleUserDTO(user));
		} catch {
			errorSimple(res, 404, "User not found");
		}
	};

	getUserProducts(req,res){
		const userId = req.params.userId;
    const pageNumber = Number(req.query.pageNumber);

		try {
      const userRequerido = this.mercadoLibreService.getUser(userId);
			const productosPage = this.mercadoLibreService.getProductsByUser(userRequerido.userId, pageNumber);
			res.status(200).json(toProductPageDTO(productosPage));
		} catch {
			errorSimple(res,404,"User not found");
		}
	};
}   
