"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chalk_1 = __importDefault(require("chalk"));
chalk_1.default.level = 1;
class Log {
    static log(msg) {
        console.log(msg);
    }
    static space(msg) {
        console.log(msg);
        console.log();
    }
    static green(msg, space = true) {
        space ? Log.space(chalk_1.default.green(msg)) : Log.log(chalk_1.default.green(msg));
    }
    static yellow(msg, space = true) {
        space ? Log.space(chalk_1.default.yellow(msg)) : Log.log(chalk_1.default.yellow(msg));
    }
    static blue(msg, space = true) {
        space ? Log.space(chalk_1.default.blue(msg)) : Log.log(chalk_1.default.blue(msg));
    }
    static red(msg, space = true) {
        space ? Log.space(chalk_1.default.red(msg)) : Log.log(chalk_1.default.red(msg));
    }
    static purple(msg, space = true) {
        space ? Log.space(chalk_1.default.bgMagenta(msg)) : Log.log(chalk_1.default.bgMagenta(msg));
    }
    static json(msg) {
        return JSON.stringify(msg, null, 2);
    }
}
exports.default = Log;
