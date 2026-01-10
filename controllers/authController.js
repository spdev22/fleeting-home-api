const usersService = require('../services/usersService');
const AuthDTO = require('../contracts/authentication/AuthDTO');
const { isError } = require('../models/Errors/Errors.User');
const { ErrorResponse, Ok } = require('./utils');

const register = async (req, res) => {
    const { name, email, password, phoneNumber } = req.body;
    const result = await usersService.register(name, email, password, phoneNumber);

    if (isError(result)) return ErrorResponse(res, result);

    return Ok(res, new AuthDTO(result.user.email, result.user.phoneNumber, result.token));
};

const login = async (req, res) => {

    var { email, password } = req.body;
    const result = await usersService.login(email, password);

    if (isError(result)) return ErrorResponse(res, result);

    return Ok(res, new AuthDTO(result.user.email, result.user.phoneNumber, result.token));
}

module.exports = { register, login };