class User {
    constructor(name, email, phoneNumber, isOwner = false) {
        this.name = name;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.isOwner = isOwner;
    }
}

module.exports = User;