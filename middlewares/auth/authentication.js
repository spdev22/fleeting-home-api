const config = require('../../config');
const jwt = require('jsonwebtoken');
const usersService = require('../../services/usersService')

const verifyIsValidToken = (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) return res.status(403).json({ auth: false, message: 'No token provided' });

    jwt.verify(token, config.secret, (err, decoded) => {
        if (err) return res.status(401).json({ message: 'Failed to authenticate token' });
        req.userId = decoded.id;
        next();
    });

}

const verifyUserIsRegistered = (req, res, next) => {
    if (usersService.getUserById(req.userId)) return next();
    return res.status(403).json({ message: 'El usuario no existe' });
}

module.exports = { verifyIsValidToken, verifyUserIsRegistered };