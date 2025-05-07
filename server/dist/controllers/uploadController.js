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
const Log_1 = __importDefault(require("../utils/Log"));
const ImageTransform_1 = __importDefault(require("../utils/ImageTransform"));
const TryCatch_1 = __importDefault(require("../utils/TryCatch"));
const upload = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    return yield (0, TryCatch_1.default)(() => __awaiter(void 0, void 0, void 0, function* () {
        var _a;
        Log_1.default.blue(`[server]: Upload`);
        if (!req.files || !((_a = req.files) === null || _a === void 0 ? void 0 : _a.asset))
            throw new Error(`Missing upload file`);
        const uploadPath = `${ImageTransform_1.default.rootDir()}/images/public/`;
        const asset = req.files.asset;
        const [outFile, fileName] = yield ImageTransform_1.default.toWebP(asset.data, uploadPath);
        const uri = ImageTransform_1.default.serveImage(fileName);
        Log_1.default.log(uri);
        res.send({ success: true, uri });
    }), (err) => {
        res.send({ success: false, error: err });
    });
});
const UploadController = {
    upload,
};
exports.default = UploadController;
