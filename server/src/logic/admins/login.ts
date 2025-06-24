import AdminDB from "../../db/adminDb";
import Hash from "../../utils/Hash";
import { ClientSession } from "mongoose";
import AdminValidation from "../../validation/adminValidation";
import { Admin } from "../../models/adminModel";

export const login = async (rawData: any, session: ClientSession) => {
  const { userName, password } = AdminValidation.loginAdmin(rawData);

  let admin: Admin;
  try {
    admin = (await AdminDB.findByUsernameError(userName, session)).toAdmin();
  } catch (e) {
    throw new Error(`Incorrect username or password`);
  }

  const passwordMatch = await Hash.decrypt(admin.password, password);

  if (!passwordMatch) throw new Error(`Incorrect username or password`);

  return admin;
};
