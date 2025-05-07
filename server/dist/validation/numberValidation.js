"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const isNumber = (data) => {
    if (!data)
        return false;
    if (typeof data === "number" || typeof data === "bigint")
        return true;
    return false;
};
const greaterThanEqual18 = (data) => {
    if (!isNumber(data))
        return false;
    if (data >= 18)
        return true;
    return false;
};
const greaterThanEqual21 = (data) => {
    if (!isNumber(data))
        return false;
    if (data >= 18)
        return true;
    return false;
};
const NumberValidation = {
    isNumber,
    greaterThanEqual18,
    greaterThanEqual21,
};
exports.default = NumberValidation;
