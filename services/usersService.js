const { v4: uuid } = require("uuid");
const UserModel = require('../db/UserModel');
const dayjs = require('dayjs');


const getUserById = id => UserModel.getUserById(id);
const createUser = async (name, email, phoneNumber) => {
    var user = {
        id: uuid(),
        name,
        email,
        phoneNumber,
        isOwner: false,
        createdAt: dayjs().format('YYYY-MM-DD'),
        updatedAt: dayjs().format('YYYY-MM-DD')
    }
    UserModel.createUser(user);
    return user;
}

module.exports = { getUserById, createUser }