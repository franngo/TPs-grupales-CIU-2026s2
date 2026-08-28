export const validateSchema = (schema) => {
    return async (req, res, next) => {
        try {
            req.body = await schema.validate(req.body, {
                abortEarly: false
            });

            next();
        } catch (error) {
            return res.status(400).json({
                message: error.errors
            });
        }
    };
}