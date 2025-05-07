import UserDB from "../../db/userDb";
import { IUser } from "../../interfaces/user";
import Hash from "../../utils/Hash";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { user: IUser }) => void;

const updatePassword = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { password } = UserValidation.password(rawData);
          const { userId } = UserValidation.userId(rawData);

          const hashed = await Hash.encrypt(password);

          const user = (
            await UserDB.updatePassword(userId, hashed, session)
          ).toUser();

          onSuccess({ user });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default updatePassword;
