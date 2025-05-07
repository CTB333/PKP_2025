"use strict";
var __awaiter =
  (this && this.__awaiter) ||
  function (thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P
        ? value
        : new P(function (resolve) {
            resolve(value);
          });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done
          ? resolve(result.value)
          : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
const sharp_1 = __importDefault(require("sharp"));
const UniqueId_1 = __importDefault(require("./UniqueId"));
const rootDir = () => {
  console.log(`Root: ${__basedir}`);
  return __basedir;
};
const toWebP = (data, savePath) =>
  __awaiter(void 0, void 0, void 0, function* () {
    const fileName = `${(0, UniqueId_1.default)()}.webp`;
    const path = savePath + fileName;
    const outFile = yield (0, sharp_1.default)(data).toFile(path);
    return [outFile, fileName];
  });
const serveImage = (fileName) => {
  return `http://localhost:${process.env.port}/${fileName}`;
};
const ImageTransform = {
  rootDir,
  toWebP,
  serveImage,
};
exports.default = ImageTransform;
