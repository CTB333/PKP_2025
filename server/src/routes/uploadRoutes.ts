import Express from "express";
import UploadController from "../controllers/uploadController";

const UploadRouter = Express.Router();

UploadRouter.post(`/`, UploadController.upload);

export default UploadRouter;
