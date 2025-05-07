import { OnError } from "./../types";
import TryCatch from "../../utils/TryCatch";
import SessionController from "../sessionController";
import UserDB from "../../db/userDb";
import UserValidation from "../../validation/userValidation";
import Hash from "../../utils/Hash";
import { IUser } from "../../interfaces/user";

type OnSuccess = (params: { user: IUser }) => void;

const login = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { email, password } = UserValidation.loginValidation(rawData);
          const user = await UserDB.findByEmail(email, session);

          if (!user) throw new Error(`Invalid Password or Email`);

          const validPwd = await Hash.decrypt(user.password, password);

          if (!validPwd) throw new Error(`Invalid Email or Password`);

          onSuccess({ user: user.toUser() });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default login;
