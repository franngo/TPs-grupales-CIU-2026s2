// import { constante_a_importar } from "../dtos/dtos.js"
import { HEADER } from '../constants.js'

class AuthController {
    
	constructor(mercadoLibreService) {
		this.mercadoLibreService = mercadoLibreService;
		this.tokenController = tokenController;
	}


    login = async (req, res) => {
        const { email, password } = req.body;
        try {
            const validatedData = await logingBodySchema.validate(req.body, { abortEarly: false });
            const user = this.authService.login(email, password, validatedData);
            const token = this.tokenController.generateToken(user.id);

            const { id, name, image } = simpleUser(user);
            const followers = simpleFollowers(user.followers);
            const responseData = { 
                id, 
                email: user.email, 
                name, 
                image, 
                followers: followers, 
                posts: simplePosts(this.authService.getPostByUserId(id))
                
            };

            res.header(HEADER, token).json(responseData);

        } catch (error) {
            if(error.name === 'ValidationError') {
                return res.status(400).json({ message: error.errors });
            } else if (error.name === 'UserException') {
                return res.status(400).json({ message: error.message });
            }
        }
    }

    register = async (req, res) => {
        const { name, email, password, image } = req.body;
        const draftUser = { name, email, password, image };
        try {
            const validatedData = await registerBodySchema.validate(req.body, { abortEarly: false });
            const user = this.authService.register(draftUser, validatedData); 
            const token = this.tokenController.generateToken(user.id);
            
            const responseData = { 
                id: user.id, 
                email, 
                name, 
                image, 
                followers: simpleFollowers(user.followers), 
                posts: simplePosts(this.authService.getPostByUserId(user.id))
            };

            res.header(HEADER, token).json(responseData);
        } catch (error) {
            if(error.name === 'ValidationError') {
                return res.status(400).json({ message: error.errors });
            } else if (error.name === 'UserException') {
                return res.status(400).json({ message: error.message });
            }
        }
    }
}

export default AuthController;