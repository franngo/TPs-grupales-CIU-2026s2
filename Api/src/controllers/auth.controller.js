import { HEADER } from '../utils/constants.js'
import { toUserDTO, } from '../dtos/dtos.js';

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
       

        res.header(HEADER, token).json(responseData);

    } catch (error) {
        

        return res.status(400).json({
             message: "Invalid credentials"
        });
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
                
            res.header(HEADER, token).json(responseData);

        } catch (error) {
              console.error("ERROR EN REGISTER:", error);

                return res.status(400).json({
                    message: error.message
                });
        //   return res.status(400).json({
        //      message: "Invalid data"
        // });
        }
    }
	    
}

export default AuthController;