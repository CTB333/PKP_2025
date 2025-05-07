import { IAdmin } from "../interfaces/admin";
import { MongoDoc, Session } from "../interfaces/mongo";
import { Admin, AdminModel } from "../models/adminModel";

const findById = async (adminId: string, session: Session = null) => {
  const admin = await AdminModel.findOne({ adminId }).session(session);
  if (!admin) return undefined;
  return admin as MongoDoc<Admin>;
};

const findByIdError = async (adminId: string, session: Session = null) => {
  const admin = await findById(adminId, session);
  if (!admin) throw new Error(`Could not find admin`);
  return admin;
};

const findByUsername = async (userName: string, session: Session = null) => {
  const admin = await AdminModel.findOne({ userName }).session(session);
  if (!admin) return undefined;
  return admin as MongoDoc<Admin>;
};

const findByUsernameError = async (
  userName: string,
  session: Session = null
) => {
  const admin = await findByUsername(userName, session);
  if (!admin) throw new Error(`Could not find admin`);
  return admin;
};

const findAll = async (session: Session = null) => {
  const admin = (await AdminModel.find({}).session(session)) ?? [];
  return admin;
};

const createAdmin = async (adminData: IAdmin, session: Session = null) => {
  const admin = new Admin(adminData);
  await AdminModel.create([admin], { session });
  return admin;
};

const AdminDB = {
  findById,
  findByIdError,
  findByUsername,
  findByUsernameError,
  createAdmin,
  findAll,
};

export default AdminDB;
