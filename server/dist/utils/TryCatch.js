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
const Log_1 = __importDefault(require("./Log"));
const TryCatch = (tryFunc, catchFunc, errLoc) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield tryFunc();
    }
    catch (e) {
        Log_1.default.red(`${errLoc ? errLoc + " " : ""}Error`, false);
        Log_1.default.yellow(e.message);
        yield catchFunc(e.message);
    }
});
exports.default = TryCatch;
