"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const userController_1 = __importDefault(require("../controllers/userController"));
const UserRoutes = (io, socket) => {
    socket.on("user/signup", userController_1.default.signUpUser(io, socket));
    socket.on("user/login", userController_1.default.login(io, socket));
    socket.on("user/get", userController_1.default.getUser(io, socket));
};
exports.default = UserRoutes;
