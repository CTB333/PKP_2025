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
Object.defineProperty(exports, "__esModule", { value: true });
const userModel_1 = require("../models/userModel");
const createUser = (data_1, ...args_1) => __awaiter(void 0, [data_1, ...args_1], void 0, function* (data, session = null) {
    const userData = new userModel_1.User(data);
    const user = (yield userModel_1.UserModel.create([userData], { session }))[0];
    return user;
});
const organizeEvent = (eventId_1, userId_1, ...args_1) => __awaiter(void 0, [eventId_1, userId_1, ...args_1], void 0, function* (eventId, userId, session = null) {
    const user = yield findByIdError(userId, session);
    if (user.events.includes(eventId))
        throw new Error(`User has allready organized event`);
    user.events.push(eventId);
    yield user.save({ session });
    return user;
});
const findByEmail = (email_1, ...args_1) => __awaiter(void 0, [email_1, ...args_1], void 0, function* (email, session = null) {
    const user = yield userModel_1.UserModel.findOne({ email });
    if (user)
        return user;
    return undefined;
});
const findById = (userId_1, ...args_1) => __awaiter(void 0, [userId_1, ...args_1], void 0, function* (userId, session = null) {
    const user = yield userModel_1.UserModel.findOne({ userId }).session(session);
    if (user)
        return user;
    return undefined;
});
const findByIdError = (userId_1, ...args_1) => __awaiter(void 0, [userId_1, ...args_1], void 0, function* (userId, session = null) {
    const user = yield findById(userId, session);
    if (!user)
        throw new Error(`User ${userId} could not be found`);
    return user;
});
const UserDB = {
    createUser,
    organizeEvent,
    findByEmail,
    findById,
    findByIdError,
};
exports.default = UserDB;
