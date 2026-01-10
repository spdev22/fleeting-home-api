const ErrorsHttpCode = {
    'Unauthorized': 401,
    'Conflict': 409,
    'InternalServerError': 500,
    'NotFound': 404
}

const ErrorResponse = (res, error) => res.status(ErrorsHttpCode[error.type]).json({ error: true, message: 'Some went wrong', data: error });
const Ok = (res, data) => res.status(200).json({ error: false, message: 'OK', data });

module.exports = {
    ErrorResponse,
    Ok,
}