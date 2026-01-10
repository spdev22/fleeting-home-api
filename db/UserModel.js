const DB = require('./db.alquileres.json');
const { save } = require('./utils');
const User = require('../models/User');


const getUserBy = (property, value) => {
    const userModel = DB.users.find(user => user[property] === value);
    if (userModel === undefined) return null;
    return new User(userModel.id, userModel.name, userModel.email, userModel.password, userModel.phoneNumber);
}

const getUserById = async id => getUserBy('id', id);
const getUserByEmail = async email => getUserBy('email', email);


// prec: user is not already added
const add = async anUser => {
    DB.users.push(anUser);
    save(DB);
    return anUser;
};


module.exports = { getUserById, add, getUserByEmail };