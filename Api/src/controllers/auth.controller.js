import { HEADER } from '../utils/constants.js'
import { toUserDTO } from '../dtos/dtos.js';
import { errorSimple } from '../errores/errores.js'
import { ValidationError } from "yup";
import { validarSchemaLogin } from '../schemas/auth.schemas.js';

export class AuthController {
	constructor(mercadoLibreService, tokenController) {
		this.mercadoLibreService = mercadoLibreService;
		this.tokenController = tokenController;
	};

    login(req, res) {
        const { email, password } = req.body;

        try {
            const user = this.mercadoLibreService.login(email, password);
            const token = this.tokenController.generateToken(user.id);

            res.header(HEADER, `Bearer ${token}`).json(toUserDTO(user));
        } catch {
            errorSimple(res, 400, 'Credenciales inválidas');
        }
    };

	register(req, res) {
        const { name, email, password, image } = req.body;
        const draftNewUser = { name, email, password, image };

        try {
            const user = this.mercadoLibreService.registerNewUser(draftNewUser);
            const token = this.tokenController.generateToken(user.id);
            res.header(HEADER, `Bearer ${token}`).json(toUserDTO(user));
        } catch (error) {
            errorSimple(res, 400, error.message);
        }
    };
}
