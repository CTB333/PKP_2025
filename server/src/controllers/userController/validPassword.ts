import Hash from "../../utils/Hash";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { valid: boolean }) => void;

const validPassword = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { password } = UserValidation.password(rawData);
          const { user } = await UserValidation.mustBeAuth(rawData, session);

          const valid = await Hash.decrypt(user.password, password);

          onSuccess({ valid });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default validPassword;
