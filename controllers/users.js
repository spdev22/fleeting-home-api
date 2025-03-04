const usersService = require('../services/usersService');

class UsersController {
    async getUserById(req, res) {
        var { id } = req.params;
        id = Number(id)
        try {
            var user = await usersService.getUserById(id);
        } catch (err) {
            return res.status(403).json({ message: err.message });
        }
        return res.status(200).json({ message: 'Usuario obtenido', user });
    }
}

module.exports = new UsersController();