// import { constante_a_importar } from "../dtos/dtos.js"
import { HEADER } from '../constants.js'
import { userToDto } from '../dtos/dtos.js';

class AuthController {
    
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
		this.tokenController = tokenController;
	}


    async login(req, res) {
        const { email, password } = req.body;

        try {
            const validatedData = await validarSchemaLogin.validate( req.body, { abortEarly: false });

            const user = this.mercadoLibreService.login(email,password, validatedData);

            const token = this.tokenController.generateToken(user.id);

            const responseData = userToDto(user);
            
			/**
			 * Segun fuentes esto ya devuelve 200
			 */
            res.header(HEADER, token).json(responseData);

        } catch (error) {
            if (error.name === "ValidationError") {
                return res.status(400).json({
                    message: "Invalid credentials"
                });
            }

            if (error.name === "UserException") {
                return res.status(400).json({
                    message: "Excepcion Usuario"
                });
            }
        }
    }
	    
}



export default AuthController;