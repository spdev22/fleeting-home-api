
class User {

    static id = 0;

    constructor(name, email, phoneNumber, isOwner = false) {
        this.id = User.id++;
        this.name = name;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.isOwner = isOwner;
    }
}

module.exports = User;