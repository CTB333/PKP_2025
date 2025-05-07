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
const dateModel_1 = require("../models/dateModel");
const eventModel_1 = require("../models/eventModel");
const Log_1 = __importDefault(require("../utils/Log"));
const createEvent = (data_1, ...args_1) => __awaiter(void 0, [data_1, ...args_1], void 0, function* (data, session = null) {
    const eventModel = new eventModel_1.Event(data);
    Log_1.default.purple(Log_1.default.json(eventModel));
    const event = (yield eventModel_1.EventModel.create([eventModel], { session }))[0];
    return event;
});
const addDate = (eventId_1, data_1, ...args_1) => __awaiter(void 0, [eventId_1, data_1, ...args_1], void 0, function* (eventId, data, session = null) {
    const date = new dateModel_1.EventDate(data);
    const event = yield findByIdError(eventId, session);
    if (event.dates.find((d) => d.dateId === date.dateId))
        throw new Error(`Date allready exists in Event ${eventId}`);
    event.dates.push(date);
    event.save({ session });
    return event;
});
const updateDate = (eventId_1, data_1, ...args_1) => __awaiter(void 0, [eventId_1, data_1, ...args_1], void 0, function* (eventId, data, session = null) {
    const date = new dateModel_1.EventDate(data);
    const event = yield findByIdError(eventId, session);
    const index = event.dates.findIndex((d) => d.dateId === date.dateId);
    if (index === -1)
        throw new Error(`Date does not exist in Event ${eventId}`);
    event.dates[index] = date;
    event.save({ session });
    return event;
});
const removeDate = (eventId_1, dateId_1, ...args_1) => __awaiter(void 0, [eventId_1, dateId_1, ...args_1], void 0, function* (eventId, dateId, session = null) {
    const event = yield findByIdError(eventId, session);
    const index = event.dates.findIndex((d) => d.dateId === dateId);
    if (index === -1)
        throw new Error(`Date does not exist in Event ${eventId}`);
    event.dates = event.dates.filter((d) => d.dateId !== dateId);
    event.save({ session });
    return event;
});
const findById = (eventId_1, ...args_1) => __awaiter(void 0, [eventId_1, ...args_1], void 0, function* (eventId, session = null) {
    const event = yield eventModel_1.EventModel.findOne({ eventId }).session(session);
    if (event)
        return event;
    return undefined;
});
const findByIdError = (eventId_1, ...args_1) => __awaiter(void 0, [eventId_1, ...args_1], void 0, function* (eventId, session = null) {
    const event = yield findById(eventId, session);
    if (!event)
        throw new Error(`Event ${eventId} could not be found`);
    return event;
});
const findAll = () => __awaiter(void 0, void 0, void 0, function* () {
    const events = yield eventModel_1.EventModel.find({});
    return events;
});
const EventDB = {
    findById,
    findByIdError,
    findAll,
    createEvent,
    addDate,
    updateDate,
    removeDate,
};
exports.default = EventDB;
