const dayjs = require("dayjs");

class User {

    constructor(id, name, email, password, phoneNumber) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phoneNumber = phoneNumber;
        this.createdAt = dayjs().format('YYYY-MM-DD');
        this.updatedAt = dayjs().format('YYYY-MM-DD');
    }
}

module.exports = User;