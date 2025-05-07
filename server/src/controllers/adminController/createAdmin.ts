import AdminDB from "../../db/adminDb";
import Hash from "../../utils/Hash";
import TryCatch from "../../utils/TryCatch";
import UniqueId from "../../utils/UniqueId";
import AdminValidation from "../../validation/adminValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {}) => void;

const createAdmin = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  await SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const adminData = AdminValidation.createAdmin(rawData);
          await AdminValidation.superAdmin(rawData, session);

          const password = await Hash.encrypt(adminData.password);

          const admin = (
            await AdminDB.createAdmin(
              { ...adminData, password, adminId: UniqueId() },
              session
            )
          ).toAdmin();

          onSuccess({ admin, originalPassword: adminData.password });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default createAdmin;
