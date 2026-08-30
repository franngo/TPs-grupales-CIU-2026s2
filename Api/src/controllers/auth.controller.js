import { HEADER } from '../utils/constants.js'
import { errorToDto, toUserDTO, } from '../dtos/dtos.js';

export class AuthController {
    
	constructor(mercadoLibreService,tokenController) {
		this.mercadoLibreService = mercadoLibreService;
		this.tokenController = tokenController;
	}


    async login(req, res) {
     
    const { email, password } = req.body;

    try {
        
       
       
        const user = this.mercadoLibreService.login(email, password);
   
         
        const token = this.tokenController.generateToken(user.id);
     
       
        const responseData = toUserDTO(user);
       
        
        
        res.header(HEADER, `Bearer ${token}`).json(responseData);

        
    } catch (error) {
        
       res.status(404).json(errorToDto(404,"Invalid Credentials"))
    }
}

	async register(req, res) {
        const { name, email, password, image } = req.body;

        const draftNewUser = {
            name,
            email,
            password,
            image
        };

        try {
           
            const user = this.mercadoLibreService.registerNewUser(draftNewUser);

            const token = this.tokenController.generateToken(user.id);

            const responseData = toUserDTO(user)
                
         
            res.header(HEADER, `Bearer ${token}`).json(responseData);

        } catch (error) {
             
                return res.status(400).json(errorToDto(400,error.message))
                    
       
        }
    }
	    
}

export default AuthController;
