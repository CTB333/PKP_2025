import AdminDB from "../../db/adminDb";
import Hash from "../../utils/Hash";
import UniqueId from "../../utils/UniqueId";
import AdminValidation from "../../validation/adminValidation";
import { Session } from "../../interfaces/mongo";

type CreateAdminParams = {
  name: string;
  email: string;
  password: string;
  [key: string]: any; // in case of more fields
};

export const createAdmin = async (
  rawData: CreateAdminParams,
  session: Session
) => {
  const adminData = AdminValidation.createAdmin(rawData);
  await AdminValidation.superAdmin(rawData, session);

  const hashedPassword = await Hash.encrypt(adminData.password);

  const admin = (
    await AdminDB.createAdmin(
      { ...adminData, password: hashedPassword, adminId: UniqueId() },
      session
    )
  ).toAdmin();

  return { admin, originalPassword: adminData.password };
};
