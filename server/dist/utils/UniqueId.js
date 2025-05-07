"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const UniqueId = () => {
    return new mongoose_1.Types.ObjectId().toString();
};
exports.default = UniqueId;
