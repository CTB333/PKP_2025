import * as fs from "fs";
import * as path from "path";
import Log from "../../../utils/Log";
import RootPath from "app-root-path";

export const createPaths = (...args: string[]) => path.join(...args);

export const ROOT_DIR = RootPath.path;

export const getJsonFile = (filePath: string) => {
  const rawData = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(rawData);
  return data;
};
