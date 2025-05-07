import { IUser } from "../../interfaces/user";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { user: IUser }) => void;

const getUser = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { user } = await UserValidation.mustBeAuth(rawData, session);

          onSuccess({ user: user.toUser() });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getUser;
