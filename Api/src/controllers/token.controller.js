import jwt from 'jsonwebtoken';
import { JWT_SECRET } from "../utils/constants.js";
import { EXPIRATION_TOKEN } from "../utils/constants.js";
import { errorSimple } from "../errores/errores.js";

export class TokenController {
    constructor(mercadoLibreService) {
        this.mercadoLibreService = mercadoLibreService;
    };
  
    generateToken = (userId) => jwt.sign({ userId }, JWT_SECRET, { expiresIn: EXPIRATION_TOKEN });

    validateToken = (token) => jwt.verify(token, JWT_SECRET);

    authenticate = () => (req, res, next) => {
            const authHeader = req.headers.authorization;
            const token = authHeader && authHeader.split(' ')[1];

            if (!token) {
                return res.status(401).json(errorSimple(401, "Unauthorized."));
            }

            try {
                const decoded = this.validateToken(token);
                req.user = this.mercadoLibreService.getUser(decoded.userId);
                next();
            } catch {
                return res.status(401).json(errorSimple(401, "Unauthorized - User not authenticated"));
            }
    };
}
