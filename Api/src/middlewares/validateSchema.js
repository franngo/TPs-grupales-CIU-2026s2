import { errorToDto } from "../dtos/dtos.js";

export const validateSchema = (schema) => {
    return async (req, res, next) => {
        try {
            req.body = await schema.validate(req.body, {
                abortEarly: false
            });

            next();
        } catch (error) {
            console.log("error: ", error)
            res.status(400).json(errorToDto(400,"Invalid Data"))
           
        }
    };
}

export const validateQueryParamsSchema = (schema) => {
    return async (req, res, next) => {
        try {
            await schema.validate(req.query, {
                abortEarly: false,
            });

            next();
        } catch (error) {
            console.log("error: ", error)
            res.status(400).json(errorToDto(400,"Invalid Data"))
           
        }
    };
}