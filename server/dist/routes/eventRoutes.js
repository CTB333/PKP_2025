"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const eventController_1 = __importDefault(require("../controllers/eventController"));
const EventRoutes = (io, socket) => {
    socket.on(`event/create`, eventController_1.default.createEvent(io, socket));
    socket.on(`event/get`, eventController_1.default.getEvents(io, socket));
};
exports.default = EventRoutes;
