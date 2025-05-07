"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const uploadController_1 = __importDefault(require("../controllers/uploadController"));
const UploadRouter = express_1.default.Router();
UploadRouter.post(`/`, uploadController_1.default.upload);
exports.default = UploadRouter;
