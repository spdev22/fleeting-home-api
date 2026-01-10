class AuthDTO {
    constructor(userEmail, userPhone, authToken) {
        this.user_email = userEmail;
        this.user_phone = userPhone;
        this.auth_token = authToken;
    }
}

module.exports = AuthDTO;