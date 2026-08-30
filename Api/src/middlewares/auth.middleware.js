import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Unauthorized.' });
    }

    try {
        const secretKey = process.env.JWT_SECRET;
        req.user = jwt.verify(token, secretKey);
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Unauthorized.' });
    }
}