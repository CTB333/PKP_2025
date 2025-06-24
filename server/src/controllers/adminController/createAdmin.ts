import BuisnessLogic from "../../logic";
import TryCatch from "../../utils/TryCatch";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { admin: any; originalPassword: string }) => void;

const createAdmin = (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const result = await BuisnessLogic.Admins.createAdmin(
            rawData,
            session
          );
          onSuccess(result);
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default createAdmin;
