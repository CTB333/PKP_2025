import AdminDB from "../db/adminDb";
import { AdminType } from "../interfaces/admin";
import { Session } from "../interfaces/mongo";
import { BoolValidation } from "./boolValidation";
import StringValidation from "./stringValidation";

const loginAdmin = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.userName))
    throw new Error(`Missing username`);
  if (StringValidation.isEmptyOrNull(data?.password))
    throw new Error(`Missing password`);

  return {
    userName: data.userName as string,
    password: data.password as string,
  };
};

const createAdmin = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.userName))
    throw new Error(`Missing username`);
  if (StringValidation.isEmptyOrNull(data?.password))
    throw new Error(`Missing password`);
  let { type } = adminType(data);

  return {
    userName: data.userName as string,
    password: data.password as string,
    adminType: type,
  };
};

const adminType = (data: any) => {
  let type = data?.type;

  if (StringValidation.isEmptyOrNull(type))
    throw new Error(`Missing admin type`);
  if (type != AdminType.Super && type != AdminType.Regular)
    throw new Error(`Incorrect type`);

  return {
    type: type as AdminType,
  };
};

const adminId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.adminId))
    throw new Error(`Missing User Id`);

  return {
    adminId: data.adminId as string,
  };
};

const superAdmin = async (data: any, session: Session = null) => {
  const { adminId } = AdminValidation.adminId(data);
  const admin = await AdminDB.findByIdError(adminId, session);
  if (admin.adminType != AdminType.Super)
    throw new Error(`Incorrect admin type`);
  return {
    adminId,
    admin,
  };
};

const adminIds = (data: any) => {
  let adminIds = data?.adminIds;
  if (!adminIds || !Array.isArray(adminIds))
    throw new Error(`Missing admin ids`);

  for (let id of adminIds as any[]) {
    if (StringValidation.isEmptyOrNull(id))
      throw new Error(`Incorrect id type`);
  }

  return {
    adminIds: adminIds as string[],
  };
};

const getAdmins = (data: any) => {
  const { adminIds } = AdminValidation.adminIds(data);

  if (!BoolValidation.isBoolean(data?.all))
    throw new Error(`Missing all field`);

  return {
    adminIds,
    all: data?.all as boolean,
  };
};

const AdminValidation = {
  adminId,
  loginAdmin,
  createAdmin,
  superAdmin,
  getAdmins,
  adminIds,
};

export default AdminValidation;
