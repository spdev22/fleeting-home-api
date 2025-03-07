const DB = require('./db.alquileres.json');
const { save } = require('./utils');
const User = require('../models/User');


const getUserBy = (property, value) => {
    const userModel = DB.users.find(user => user[property] === value);
    if (!userModel) return null;
    return new User(userModel.id, userModel.name, userModel.email, userModel.password, userModel.phoneNumber);
}

const getUserById = id => getUserBy('id', id);
const getUserByEmail = email => getUserBy('email', email);

const createUser = anUser => {
    const isAlreadyAdded = DB.users.find(user => anUser.email === user.email);
    if (isAlreadyAdded) {
        return;
    }
    DB.users.push(anUser);
    save(DB);

    return anUser;
};


module.exports = { getUserById, createUser, getUserByEmail };