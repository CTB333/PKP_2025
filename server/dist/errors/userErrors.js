"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const signUpError = (err) => {
    if (err && (err === null || err === void 0 ? void 0 : err.includes("E11000"))) {
        if (err.includes("userName"))
            return "This username is taken";
        return "The email given is allready registered";
    }
    return err;
};
const loginError = (err) => {
    return err;
};
const UserErrors = {
    signUpError,
    loginError,
};
exports.default = UserErrors;
