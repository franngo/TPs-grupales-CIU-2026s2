import { errorSimple } from "../errores/errores.js";

export const validateSchema = (schema) => (req, res, next) => {
    if (!req.body) {
        return errorSimple(res, 400, "El body es obligatorio")
    }

    try {
        req.body = schema.validateSync(req.body, { abortEarly: false });
        next();
    } catch (error) {
        errorSimple(res, 400, error.errors.join(", "));
    }
};

export const validateQueryParamsSchema = (schema) => (req, res, next) => {
    try {
        schema.validateSync(req.query, { abortEarly: false });
        next();
    } catch (error) {
        errorSimple(res, 400, error.errors.join(", "));
    }
};
