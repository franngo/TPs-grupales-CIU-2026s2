import fs from "fs";
import path from "path";
import dotenv from "dotenv";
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

export const validateEnv = (schema) => {
    const envPath = path.resolve(process.cwd(), ".env");

    if (!fs.existsSync(envPath)) {
        console.error("El archivo .env no existe.");
        process.exit(1);
    }

    const envConfig = dotenv.parse(fs.readFileSync(envPath, "utf-8"));

    try {
        const validatedEnv = schema.validateSync(envConfig, { abortEarly: false });
        Object.assign(process.env, validatedEnv);
    } catch (error) {
        error.errors.forEach(err => console.error(`${err}`));
        process.exit(1);
    }
};
