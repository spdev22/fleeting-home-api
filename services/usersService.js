const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const config = require('../config');
const User = require('../models/User');

const { v4: uuid } = require("uuid");
const UserModel = require('../db/UserModel');


const getUserById = id => UserModel.getUserById(id);

const login = async (email, password) => {
    var user = await UserModel.getUserByEmail(email);
    if (!user) throw new Error('El usuario no existe');
    var isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) throw new Error('Contraseña incorrecta');
    var token = jwt.sign({ id: user.id }, config.secret, { expiresIn: 86400 });
    return { token };
}

const register = async (name, email, password, phoneNumber) => {
    const hashedPassword = await bcrypt.hashSync(password, 8);

    const user = new User(uuid(), name, email, hashedPassword, phoneNumber)

    UserModel.createUser(user);

    const token = jwt.sign({ id: user.id }, config.secret, { expiresIn: 86400 });

    return { token };
}

module.exports = { getUserById, register, login }