const ErrorType = Object.freeze({
    Conflict: 'Conflict',
    NotFound: 'NotFound',
    Unauthorized: 'Unauthorized'
});

class Error {
    code;
    description;
    type;
    constructor(code, description, type) {
        this.code = code;
        this.description = description;
        this.type = type;
    }

    static Conflict = (code = "General.Conflict", description = "A conflict has occurred") => {
        return new Error(code, description, ErrorType.Conflict);
    }

    static NotFound = (code = "General.NotFound", description = "The resource was not found") => {
        return new Error(code, description, ErrorType.NotFound);
    }

    static Unauthorized = (code = "General.Unauthorized", description = "Unauthorized") => {
        return new Error(code, description, ErrorType.Unauthorized);
    }
}

class User {
    static DuplicatedEmail = () => { return Error.Conflict('User.DuplicateEmail', 'The user already exists') };
    static NotFound = () => { return Error.NotFound('User.NotFound', 'The user does not exist') };
}

class Authentication {
    static InvalidCredentials = () => { return Error.Unauthorized('Authentication.InvalidCredentials', 'Invalid credentials') };
}

class Property {
    static NotFound = () => { return Error.NotFound('Property.NotFound', 'The property does not exist') };
}

class Errors {
    static User = User;
    static Authentication = Authentication;
    static Property = Property;
}

const isError = error => error instanceof Error;



module.exports = { Errors, isError }
