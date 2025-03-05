const usersService = require('../services/usersService');


const getUserById = async (req, res) => {
    var { id } = req.params;
    id = Number(id)
    try {
        var user = await usersService.getUserById(id);
    } catch (err) {
        return res.status(403).json({ message: err.message });
    }
    return res.status(200).json({ message: 'Usuario obtenido', user });
}

const createUser = async (req, res) => {
    var { name, email, phoneNumber } = req.body;
    try {
        var user = await usersService.createUser(name, email, phoneNumber);
    } catch (err) {
        return res.status(403).json({ status: 403, message: err.message });
    }
    return res.status(201).json({ status: 201, message: 'Usuario creado', user });
}

module.exports = {
    getUserById,
    createUser
};