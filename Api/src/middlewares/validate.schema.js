import { errorSimple } from "../errores/errores.js";

export const validateSchema = (schema) => async (req, res, next) => {
    try {
        req.body = await schema.validate(req.body, { abortEarly: false });
        next();
    } catch {
        res.status(400).json(errorSimple(400, "Invalid Data"));
    }
};

export const validateQueryParamsSchema = (schema) => async (req, res, next) => {
    try {
        await schema.validate(req.query, { abortEarly: false });
        next();
    } catch {
        res.status(400).json(errorSimple(400,"Invalid Data"));
    }
};
