import AdminDB from "../../db/adminDb";
import { IAdmin } from "../../interfaces/admin";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import AdminValidation from "../../validation/adminValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { admins: IAdmin[] }) => void;

const getAdmins = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  await SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { all, adminIds } = AdminValidation.getAdmins(rawData);

          const admins = (await AdminDB.findAll(session))
            .map((admin) => admin.toAdmin())
            .filter((admin) => (all ? true : adminIds.includes(admin.adminId)));

          Log.purple(Log.json(admins));

          onSuccess({
            admins,
          });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getAdmins;
