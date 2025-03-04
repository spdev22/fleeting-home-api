var db = require('../db/alquileres');

class UsersService {
    async getUserById(id) {
        return db.users.find(user => user.id === id);
    }

}

module.exports = new UsersService();