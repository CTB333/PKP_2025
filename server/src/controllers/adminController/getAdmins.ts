import { raw } from "body-parser";
import AdminDB from "../../db/adminDb";
import { IAdmin } from "../../interfaces/admin";
import BuisnessLogic from "../../logic";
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
          const admins: IAdmin[] = await BuisnessLogic.Admins.getAdmins(rawData, session);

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
