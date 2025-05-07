import { Request, Response } from "express";
import Log from "../utils/Log";
import { UploadedFile } from "express-fileupload";
import ImageUtils from "../utils/ImageUtils";
import TryCatch from "../utils/TryCatch";

const upload = async (req: Request, res: Response) =>
  await TryCatch(
    async () => {
      if (!req.files || !req.files?.asset)
        throw new Error(`Missing upload file`);

      const uploadPath = ImageUtils.getImageLocationPath();
      const asset: UploadedFile = req.files.asset as UploadedFile;

      const [outFile, fileName] = await ImageUtils.toWebP(
        asset.data,
        uploadPath
      );

      const uri = ImageUtils.serveImage(fileName);

      res.send({ success: true, uri });
    },
    (err) => {
      res.send({ success: false, error: err });
    }
  );

const UploadController = {
  upload,
};

export default UploadController;
