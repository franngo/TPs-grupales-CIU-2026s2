import jwt from 'jsonwebtoken';

import { JWT_SECRET } from '../utils/constants.js';
import { EXPIRATION_TOKEN } from '../utils/constants.js';

export class TokenController {
  constructor(mercadoLibreService) {
    this.mercadoLibreService = mercadoLibreService;
  }
  
  generateToken = (userId) => jwt.sign({ userId }, JWT_SECRET, { expiresIn: EXPIRATION_TOKEN });
  
  validateToken = (token) => jwt.verify(token, JWT_SECRET);

  authenticate = () => {
        return (req, res, next) => {
            const authHeader = req.headers.authorization;
           
            if (!authHeader) {
                 console.log("ACAAAA")
                return res.status(401).json({
                    error: "Authorization header is required"
                });
            }

            try {
               
               const token = authHeader.split(" ")[1];
              console.log(token,"token")
             const decoded = this.validateToken(token);
              console.log("Paso validacion")
             const user = this.mercadoLibreService.getUser(decoded.userId);
               
            req.user = user;

            next();
                

            } catch (error) {
               console.log(error)
                return res.status(401).json({
                    error: "Invalid or expired token"
                });
            }
        };
    };
}

export default TokenController;