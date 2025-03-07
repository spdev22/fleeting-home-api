const usersService = require('../services/usersService');

const register = async (req, res) => {
    var { name, email, password, phoneNumber } = req.body;
    try {
        const { token } = await usersService.register(name, email, password, phoneNumber);
        return res.status(201).json({ status: 201, message: 'Usuario creado', token });
    } catch (err) {
        return res.status(403).json({ message: err.message });
    }
}

const login = async (req, res) => {
    var { email, password } = req.body;
    try {
        const { token } = await usersService.login(email, password);
        return res.status(200).json({ message: 'Usuario autenticado', token });
    } catch (err) {
        return res.status(403).json({ message: err.message });
    }
}

module.exports = { register, login };