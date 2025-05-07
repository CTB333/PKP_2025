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
const userErrors_1 = __importDefault(require("../errors/userErrors"));
const Hash_1 = __importDefault(require("../utils/Hash"));
const Log_1 = __importDefault(require("../utils/Log"));
const TryCatch_1 = __importDefault(require("../utils/TryCatch"));
const UniqueId_1 = __importDefault(require("../utils/UniqueId"));
const stringValidation_1 = __importDefault(require("../validation/stringValidation"));
const userValidation_1 = __importDefault(require("../validation/userValidation"));
const socketController_1 = __importDefault(require("./socketController"));
const signUpUser = (0, socketController_1.default)((io, socket, rawData) => (0, TryCatch_1.default)(() => __awaiter(void 0, void 0, void 0, function* () {
    const data = userValidation_1.default.signUpValidation(rawData);
    const newPwd = yield Hash_1.default.encrypt(data.password);
    const user = yield userDb_1.default.createUser(Object.assign(Object.assign({}, data), { userId: (0, UniqueId_1.default)(), password: newPwd, events: [] }));
    socket.emit(`user/signup:success`, {
        user: user.toUser(),
    });
    Log_1.default.green(`[server]: Sign Up Success`);
}), (err) => {
    socket.emit(`user/signup:error`, userErrors_1.default.signUpError(err));
}, "Sign Up"));
const login = (0, socketController_1.default)((io, socket, rawData) => (0, TryCatch_1.default)(() => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = userValidation_1.default.loginValidation(rawData);
    const user = yield userDb_1.default.findByEmail(email);
    if (!user)
        throw new Error(`Invalid Password or Email`);
    const validPwd = yield Hash_1.default.decrypt(user.password, password);
    if (!validPwd)
        throw new Error(`Invalid Email or Password`);
    socket.data.userId = user.userId;
    socket.emit(`user/login:success`, {
        user: user.toUser(),
    });
    Log_1.default.green(`[server]: Login Success`);
}), (err) => {
    socket.emit(`user/login:error`, userErrors_1.default.loginError(err));
}, "Login"));
const getUser = (0, socketController_1.default)((io, socket, rawData) => (0, TryCatch_1.default)(() => __awaiter(void 0, void 0, void 0, function* () {
    if (stringValidation_1.default.isEmptyOrNull(rawData))
        throw new Error(`Expected to have an id`);
    const userId = rawData;
    const user = yield userDb_1.default.findById(userId);
    if (!user)
        throw new Error(`User cannot be found`);
    socket.emit(`user/get:success`, { user: user.toUser() });
    Log_1.default.green(`[server]: Get User`);
}), (err) => {
    socket.emit(`user/get:error`, userErrors_1.default.loginError(err));
}));
const UserController = {
    signUpUser,
    login,
    getUser,
};
exports.default = UserController;
