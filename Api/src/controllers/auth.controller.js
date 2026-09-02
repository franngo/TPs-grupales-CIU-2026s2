import { HEADER } from '../utils/constants.js'
import { toUserDTO, } from '../dtos/dtos.js';
import { errorSimple } from "../errores/errores.js";

export class AuthController {
	constructor(mercadoLibreService,tokenController) {
		this.mercadoLibreService = mercadoLibreService;
		this.tokenController = tokenController;
	}

    login(req, res) {
     
    const { email, password } = req.body;

    try {
        
        const user = this.mercadoLibreService.login(email, password);
          
        const token = this.tokenController.generateToken(user.id);
            
        const responseData = toUserDTO(user);
              
        res.header(HEADER, `Bearer ${token}`).json(responseData);
       
    } catch (error) {
        
          errorSimple(res,400, "Invalid Credentials")
        
    }
}

	 register(req, res) {
        const { name, email, password, image } = req.body;

        const draftNewUser = { name, email, password, image };

        try {
           
            const user = this.mercadoLibreService.registerNewUser(draftNewUser);
            const token = this.tokenController.generateToken(user.id);
            const responseData = toUserDTO(user)
                        
            res.header(HEADER, `Bearer ${token}`).json(responseData);

        } catch (error) {            
            
            errorSimple(res,400, error.message)      
        }
    }
	    
}

export default AuthController;
