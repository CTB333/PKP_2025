import TryCatch from "../../utils/TryCatch";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { key: string }) => void;

const initKeys = async (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  await TryCatch(
    async () => {
      const key = process.env.STRIPE_PUBLISH_KEY;

      if (!key) throw new Error(`Environment incorrectly set`);

      onSuccess({ key });
    },
    async (err) => {
      onError(err);
    }
  );

export default initKeys;
