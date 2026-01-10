const config = require('../../config');
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) return res.status(403).json({ error: true, message: 'No token provided', data: null });

    jwt.verify(token, config.secret, (err, decoded) => {
        if (err) return res.status(401).json({ error: true, message: 'Failed to authenticate token', data: null });
        req.userId = decoded.id;
        next();
    });

}

module.exports = { verifyToken };