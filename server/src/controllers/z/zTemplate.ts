import TryCatch from "../../utils/TryCatch";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {}) => void;

const template = async (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  await SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          onSuccess({});
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default template;
