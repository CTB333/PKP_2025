"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const Log_1 = __importDefault(require("./utils/Log"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const body_parser_1 = require("body-parser");
const mongoose_1 = __importDefault(require("mongoose"));
const eventRoutes_1 = __importDefault(require("./routes/eventRoutes"));
const uploadRoutes_1 = __importDefault(require("./routes/uploadRoutes"));
const express_fileupload_1 = __importDefault(require("express-fileupload"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config();
global.__basedir = path_1.default.resolve(__dirname);
const app = (0, express_1.default)();
const server = (0, http_1.createServer)(app);
const port = process.env.PORT;
const io = new socket_io_1.Server(server, {
    cors: {
        origin: ["http://localhost:8081"],
    },
    /* options */
});
app.use((0, body_parser_1.json)());
app.use((0, express_fileupload_1.default)());
app.get("/", (req, res) => {
    res.send("Express + TypeScript Server");
});
app.use("/upload", uploadRoutes_1.default);
io.on("connection", (socket) => {
    Log_1.default.blue(`[socket ${socket.id}]: Connected`);
    socket.onAny((eventName, ...args) => {
        const skipArgs = eventName.includes("event:create:images") || !args;
        Log_1.default.green("[server]: " + eventName, !skipArgs ? false : true);
        !skipArgs && Log_1.default.green(Log_1.default.json(args));
    });
    (0, userRoutes_1.default)(io, socket);
    (0, eventRoutes_1.default)(io, socket);
});
const db = `mongodb+srv://Colin:Colin@pkpdev.hnxac.mongodb.net/${"testing"}?retryWrites=true&w=majority`;
mongoose_1.default
    .connect(db, {
    // keepAlive: true,
    connectTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    family: 4, // Use IPv4, skip trying IPv6
    autoIndex: true,
})
    .then(() => server.listen(port, () => {
    Log_1.default.blue(`[server]: DB & Server is running at http://localhost:${port}`);
}))
    .catch((err) => Log_1.default.red(`[server]: Database failed to connect\n${err}`));
