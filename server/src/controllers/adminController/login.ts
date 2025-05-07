import AdminDB from "../../db/adminDb";
import { IAdmin } from "../../interfaces/admin";
import { Admin } from "../../models/adminModel";
import Hash from "../../utils/Hash";
import TryCatch from "../../utils/TryCatch";
import AdminValidation from "../../validation/adminValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { admin: IAdmin }) => void;

const login = async (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  await SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { userName, password } = AdminValidation.loginAdmin(rawData);

          let admin: Admin;
          try {
            admin = (
              await AdminDB.findByUsernameError(userName, session)
            ).toAdmin();
          } catch (e) {
            throw new Error(`Incorrect username or password`);
          }

          const passwordMatch = await Hash.decrypt(admin.password, password);

          if (!passwordMatch) throw new Error(`Incorrect username or password`);

          onSuccess({ admin });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default login;
