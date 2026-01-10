const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const config = require('../config');
const User = require('../models/User');
const { Errors } = require('../models/Errors/Errors.User');

const { v4: uuid } = require("uuid");
const UserModel = require('../db/UserModel');

const register = async (name, email, password, phoneNumber) => {
    // hash password
    const hashedPassword = await bcrypt.hashSync(password, 8);
    // create user
    const user = new User(uuid(), name, email, hashedPassword, phoneNumber)
    // check if user already exists
    if (await UserModel.getUserByEmail(email) !== null) return Errors.User.DuplicatedEmail();
    // add user to db
    await UserModel.add(user);
    // generate token
    const token = jwt.sign({ id: user.id }, config.secret, { expiresIn: 86400 });

    return new AuthenticationResult(user, token);
}

const login = async (email, password) => {
    // get user
    const user = await UserModel.getUserByEmail(email);

    if (!(user instanceof User)) return Errors.Authentication.InvalidCredentials();
    // compare password
    var isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) return Errors.Authentication.InvalidCredentials();
    // generate token
    const token = jwt.sign({ id: user.id }, config.secret, { expiresIn: 86400 });

    return new AuthenticationResult(user, token);
}

class AuthenticationResult {
    constructor(user, token) {
        this.user = user;
        this.token = token;
    }
}



module.exports = { register, login }