"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const userDb_1 = __importDefault(require("../db/userDb"));
const numberValidation_1 = __importDefault(require("./numberValidation"));
const stringValidation_1 = __importDefault(require("./stringValidation"));
const signUpValidation = (rawData) => {
    if (stringValidation_1.default.isEmptyOrNull(rawData === null || rawData === void 0 ? void 0 : rawData.firstName))
        throw new Error(`Missing First Name`);
    if (stringValidation_1.default.isEmptyOrNull(rawData === null || rawData === void 0 ? void 0 : rawData.lastName))
        throw new Error(`Missing Last Name`);
    if (stringValidation_1.default.isEmptyOrNull(rawData === null || rawData === void 0 ? void 0 : rawData.email))
        throw new Error(`Missing Email`);
    if (stringValidation_1.default.isEmptyOrNull(rawData === null || rawData === void 0 ? void 0 : rawData.phone))
        throw new Error(`Missing Phone Number`);
    if (stringValidation_1.default.isEmptyOrNull(rawData === null || rawData === void 0 ? void 0 : rawData.password))
        throw new Error(`Missing Password`);
    if (stringValidation_1.default.isEmptyOrNull(rawData === null || rawData === void 0 ? void 0 : rawData.userName))
        throw new Error(`Missing Username`);
    if (!numberValidation_1.default.isNumber(rawData === null || rawData === void 0 ? void 0 : rawData.age))
        throw new Error(`Missing Age`);
    if (!numberValidation_1.default.greaterThanEqual18(rawData === null || rawData === void 0 ? void 0 : rawData.age))
        throw new Error(`Must be older than 18`);
    return {
        userName: rawData.userName,
        firstName: rawData.firstName,
        lastName: rawData.lastName,
        email: rawData.email,
        phone: rawData.phone,
        password: rawData.password,
        age: rawData.age,
    };
};
const loginValidation = (rawData) => {
    if (stringValidation_1.default.isEmptyOrNull(rawData === null || rawData === void 0 ? void 0 : rawData.email))
        throw new Error(`Missing Email`);
    if (stringValidation_1.default.isEmptyOrNull(rawData === null || rawData === void 0 ? void 0 : rawData.password))
        throw new Error(`Missing Password`);
    return {
        email: rawData.email,
        password: rawData.password,
    };
};
const userId = (data) => {
    if (stringValidation_1.default.isEmptyOrNull(data === null || data === void 0 ? void 0 : data.userId))
        throw new Error(`Missing User Id`);
    return { userId: data.userId };
};
const mustBeAuth = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const { userId } = UserValidation.userId(data);
    const user = userDb_1.default.findByIdError(userId);
    return { userId, user };
});
const UserValidation = {
    signUpValidation,
    loginValidation,
    userId,
    mustBeAuth,
};
exports.default = UserValidation;
