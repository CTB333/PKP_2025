import sharp from "sharp";
import UniqueId from "./UniqueId";
import path, { dirname } from "path";
import FS from "fs";
import Log from "./Log";

const rootDir = () => {
  const root = path.dirname(require.main!.filename);
  return root;
};

const getURIPrefix = () => {
  return `http://localhost:${process.env.PORT}/`;
  // return "https://3f3b-2601-547-b01-ecb3-d008-eaa4-e21f-607a.ngrok-free.app";
};

const toUri = (original?: string) => {
  if (!original) return undefined;
  const originalSplit = original.split("/");
  return getURIPrefix() + "/" + originalSplit[originalSplit.length - 1];
};

const toWebP = async (
  data: Buffer,
  savePath: string
): Promise<[sharp.OutputInfo, string]> => {
  const fileName = `${UniqueId()}.webp`;
  const path = savePath + fileName;
  const outFile = await sharp(data).toFile(path);

  return [outFile, fileName];
};

const serveImage = (fileName: string) => {
  return `${getURIPrefix()}${fileName}`;
};

const getImageLocationPath = () => {
  return `${rootDir()}/images/public/`;
};

const removeImageByUri = (imageUri: string) => {
  const split = imageUri.split(getURIPrefix());

  if (split.length <= 1) return;

  const fileName = split[1];

  const filePath = getImageLocationPath() + fileName;

  FS.unlink(filePath, (err) => {
    if (err) {
      Log.red(`Remove Image Error:`, false);
      Log.yellow(err.message);
    }
  });
};

const ImageUtils = {
  rootDir,
  toWebP,
  serveImage,
  removeImageByUri,
  getImageLocationPath,
  toUri,
};

export default ImageUtils;
