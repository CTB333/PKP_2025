"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const isString = (data) => {
    if (!data)
        return false;
    if (typeof data !== "string")
        return false;
    return true;
};
const isEmptyOrNull = (data) => {
    if (!isString(data) || data.length === 0)
        return true;
    return false;
};
const isEmpty = (data) => {
    if (!isString(data))
        return false;
    if (data.length === 0)
        return true;
    return false;
};
const StringValidation = {
    isString,
    isEmpty,
    isEmptyOrNull,
};
exports.default = StringValidation;
