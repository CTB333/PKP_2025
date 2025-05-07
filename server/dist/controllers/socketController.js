"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const SocketController = (cb) => (io, socket) => (rawData) => cb(io, socket, rawData);
exports.default = SocketController;
