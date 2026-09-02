import { errorSimple } from "../errores/errores.js";

export const validateSchema = (schema) => (req, res, next) => {
    try {
        req.body = schema.validate(req.body, { abortEarly: false });
        next();
    } catch {
        res.status(400).json(errorSimple(400, "Invalid Data"));
    }
};

export const validateQueryParamsSchema = (schema) => (req, res, next) => {
    try {
        schema.validate(req.query, { abortEarly: false });
        next();
    } catch {
        res.status(400).json(errorSimple(400,"Invalid Data"));
    }
};
