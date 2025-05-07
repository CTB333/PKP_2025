"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dateValidation_1 = __importDefault(require("./dateValidation"));
const stringValidation_1 = __importDefault(require("./stringValidation"));
const createEventValidation = (data) => {
    if (stringValidation_1.default.isEmptyOrNull(data === null || data === void 0 ? void 0 : data.title))
        throw new Error(`Missing event title`);
    if (stringValidation_1.default.isEmptyOrNull(data === null || data === void 0 ? void 0 : data.desc))
        throw new Error(`Missing event description`);
    if (stringValidation_1.default.isEmptyOrNull(data === null || data === void 0 ? void 0 : data.image))
        throw new Error(`Missing event image`);
    if (!Array.isArray(data === null || data === void 0 ? void 0 : data.dates) || (data === null || data === void 0 ? void 0 : data.dates).length === 0)
        throw new Error(`Missing event dates`);
    for (let date of data.dates) {
        dateValidation_1.default.createDate(date);
    }
    return {
        title: data.title,
        desc: data.desc,
        image: data.image,
        dates: data.dates,
    };
};
const getEventValidation = (data) => {
    if ((data === null || data === void 0 ? void 0 : data.all) === undefined ||
        (data === null || data === void 0 ? void 0 : data.all) === null ||
        typeof (data === null || data === void 0 ? void 0 : data.all) !== "boolean")
        throw new Error(`Missing argument: all`);
    if ((data === null || data === void 0 ? void 0 : data.eventIds) === undefined || (data === null || data === void 0 ? void 0 : data.eventIds) === null)
        throw new Error(`Missing argument: eventIds`);
    if (!Array.isArray(data.eventIds))
        throw new Error(`Invalid argument type: eventIds`);
    return {
        all: data.all,
        eventIds: data.eventIds,
    };
};
const EventValidation = {
    createEventValidation,
    getEventValidation,
};
exports.default = EventValidation;
