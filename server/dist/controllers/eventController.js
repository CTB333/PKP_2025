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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const eventDb_1 = __importDefault(require("../db/eventDb"));
const userDb_1 = __importDefault(require("../db/userDb"));
const TryCatch_1 = __importDefault(require("../utils/TryCatch"));
const UniqueId_1 = __importDefault(require("../utils/UniqueId"));
const eventValidation_1 = __importDefault(require("../validation/eventValidation"));
const userValidation_1 = __importDefault(require("../validation/userValidation"));
const socketController_1 = __importDefault(require("./socketController"));
const createEvent = (0, socketController_1.default)((io, socket, rawData) => (0, TryCatch_1.default)(() => __awaiter(void 0, void 0, void 0, function* () {
    const { title, desc, dates, image } = eventValidation_1.default.createEventValidation(rawData);
    const { userId } = yield userValidation_1.default.mustBeAuth(rawData);
    const eventModel = {
        eventId: (0, UniqueId_1.default)(),
        dates: dates.map((d) => {
            var _a;
            return ({
                start: d.start,
                end: d.end,
                dateId: (_a = d === null || d === void 0 ? void 0 : d.dateId) !== null && _a !== void 0 ? _a : (0, UniqueId_1.default)(),
            });
        }),
        desc,
        title,
        organizerId: userId,
        image,
    };
    const event = (yield eventDb_1.default.createEvent(eventModel)).toEvent();
    const user = (yield userDb_1.default.organizeEvent(event.eventId, userId)).toUser();
    socket.emit(`event/create:success`, { event, user });
}), (err) => {
    socket.emit(`event/create:error`, err);
}));
const getEvents = (0, socketController_1.default)((io, socket, rawData) => (0, TryCatch_1.default)(() => __awaiter(void 0, void 0, void 0, function* () {
    var _a, e_1, _b, _c;
    const { all, eventIds } = eventValidation_1.default.getEventValidation(rawData);
    let events = [];
    if (!all)
        try {
            for (var _d = true, eventIds_1 = __asyncValues(eventIds), eventIds_1_1; eventIds_1_1 = yield eventIds_1.next(), _a = eventIds_1_1.done, !_a; _d = true) {
                _c = eventIds_1_1.value;
                _d = false;
                let eventId = _c;
                let event = yield eventDb_1.default.findByIdError(eventId);
                events.push(event.toEvent());
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (!_d && !_a && (_b = eventIds_1.return)) yield _b.call(eventIds_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
    if (all)
        events = (yield eventDb_1.default.findAll()).map((ev) => ev.toEvent());
    socket.emit(`event/get:success`, {
        events,
    });
}), (err) => {
    socket.emit(`event/get:error`, err);
}));
const EventController = {
    createEvent,
    getEvents,
};
exports.default = EventController;
