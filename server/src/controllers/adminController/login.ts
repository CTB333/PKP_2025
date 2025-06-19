import { IAdmin } from "../../interfaces/admin";
import BuisnessLogic from "../../logic";
import TryCatch from "../../utils/TryCatch";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { admin: IAdmin }) => void;

const login = async (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  await SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const admin = await BuisnessLogic.Admins.login(rawData, session);

          onSuccess({ admin });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default login;
