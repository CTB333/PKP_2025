"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const numberValidation_1 = __importDefault(require("./numberValidation"));
const stringValidation_1 = __importDefault(require("./stringValidation"));
const createDate = (data) => {
    if (!numberValidation_1.default.isNumber(data === null || data === void 0 ? void 0 : data.start))
        throw new Error(`Date missing start time`);
    if (!numberValidation_1.default.isNumber(data === null || data === void 0 ? void 0 : data.end))
        throw new Error(`Date missing end time`);
    if ((data === null || data === void 0 ? void 0 : data.dateId) && !stringValidation_1.default.isEmpty(data === null || data === void 0 ? void 0 : data.dateId))
        throw new Error(`Date missing Id`);
    return {
        start: data.start,
        end: data === null || data === void 0 ? void 0 : data.end,
        dateId: data === null || data === void 0 ? void 0 : data.dateId,
    };
};
const DateValidation = {
    createDate,
};
exports.default = DateValidation;
