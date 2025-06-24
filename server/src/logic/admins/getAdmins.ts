import { ClientSession } from "mongoose";
import AdminDB from "../../db/adminDb";
import Log from "../../utils/Log";
import AdminValidation from "../../validation/adminValidation";
import { IAdmin } from "../../interfaces/admin";

export const getAdmins = async (rawData: any, session: ClientSession) => {
    const { all, adminIds } = AdminValidation.getAdmins(rawData);

          const admins: IAdmin[] = (await AdminDB.findAll(session))
            .map((admin) => admin.toAdmin())
            .filter((admin) => (all ? true : adminIds.includes(admin.adminId)));

          Log.purple(Log.json(admins));

          return admins;
};