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
const socket_io_client_1 = require("socket.io-client");
const Log_1 = __importDefault(require("./utils/Log"));
const eventModel_1 = require("./models/eventModel");
const socket = (0, socket_io_client_1.io)("http://localhost:3051");
const clearAllEvents = () => __awaiter(void 0, void 0, void 0, function* () {
    setTimeout(() => {
        eventModel_1.EventModel.deleteMany({}).then(() => { });
    }, 1500);
});
const testSignUp = () => {
    Log_1.default.blue(`Signing Up`);
    socket.emit("user/signup", {
        userName: "Johnny",
        firstName: "John",
        lastName: "Doe",
        email: "johndoe@gmail.com",
        phone: "8888888888",
        password: "johndoe",
        age: 21,
    });
    socket.on("user/signup:success", (response) => {
        Log_1.default.green(`Signup Success:`);
        Log_1.default.space(Log_1.default.json(response));
    });
    socket.on("user/signup:error", (err) => {
        Log_1.default.red(`Signup Error: ${err}`);
    });
};
const testLogin = () => {
    Log_1.default.blue(`Logging In`);
    socket.emit("user/login", {
        email: "johndoe@gmail.com",
        password: "johndoe",
    }); // userId: 66799442b181b7dd595ad4e6
    socket.on("user/login:success", (response) => {
        Log_1.default.green(`Login Success:`);
        Log_1.default.space(Log_1.default.json(response));
    });
    socket.on("user/login:error", (err) => {
        Log_1.default.red(`Login Error: ${err}`);
    });
};
const testCreateEvent = () => {
    Log_1.default.blue(`Creating Event`);
    const data = {
        userId: `66799442b181b7dd595ad4e6`,
        title: `Typegoose Event`,
        desc: `It is required to put nested properties in their own class because of how typescript reflection works, it currently just translates { someprop: string } to Object in reflection. Also, under the hood, typegoose creates the schemas that would be equivalent to writing:`,
        dates: [
            {
                start: new Date("06/31/24").getTime(),
            },
        ],
    };
    socket.emit(`event/create`, data);
    socket.on("event/create:success", (response) => {
        Log_1.default.green(`Create Event Success:`);
        Log_1.default.space(Log_1.default.json(response));
    });
    socket.on("event/create:error", (err) => {
        Log_1.default.red(`Create Event Error: ${err}`);
    });
};
socket.on("connect", () => {
    Log_1.default.log(``);
    Log_1.default.space(`Client Started`);
    // testSignUp();
    // testLogin();
    // clearAllEvents()
    // .then(testCreateEvent)
    // .catch((err) => Log.red(`Could Not Clear Events: ${err}`));
});
// setTimeout(() => {
//   testSignUp();
// }, 1000);
