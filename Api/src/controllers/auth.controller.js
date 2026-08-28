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
        console.log("1 - antes del login");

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

	// async register(req, res) {
    //     const { name, email, password, image } = req.body;

    //     const draftUser = {
    //         name,
    //         email,
    //         password,
    //         image
    //     };

    //     try {
    //         const validatedData = await registerBodySchema.validate(
    //             req.body,
    //             { abortEarly: false }
    //         );

    //         const user = this.mercadoLibreService.register(
    //             draftUser,
    //             validatedData
    //         );

    //         const token = this.tokenController.generateToken(user.id);

    //         const responseData = toUserDTO(user)
                

    //         res.header(HEADER, token).json(responseData);

    //     } catch (error) {
    //         if (error.name === "ValidationError") {
    //             return res.status(400).json({
    //                 message: error.errors
    //             });
    //         }

    //         if (error.name === "UserException") {
    //             return res.status(400).json({
    //                 message: error.message
    //             });
    //         }
    //     }
    // }
	    
}

export default AuthController;