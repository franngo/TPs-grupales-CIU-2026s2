import { errorSimple } from "../errores/errores.js";

export const validatePageNumber = (req, res, next) => {
    const { pageNumber } = req.query;
    const page = Number(pageNumber);

    if (!pageNumber || isNaN(page) || page <= 0) {
        return errorSimple(res, 400, "pageNumber debe ser un número mayor a 0");
    }

    next();
};