import { BankAccount } from "./../models/payoutModel";
import UserDB from "../db/userDb";
import { Session } from "../interfaces/mongo";
import DateUtils from "../utils/DateUtils";
import Log from "../utils/Log";
import AddressValidation from "./addressValidation";
import NotificationValidation from "./notificationValidation";
import NumberValidation from "./numberValidation";
import PaymentValidation from "./paymentValidation";
import PayoutValidation from "./payoutValidation";
import StringValidation from "./stringValidation";
import { IUser } from "../interfaces/user";
import { BoolValidation } from "./boolValidation";

const signUpValidation = (rawData: any) => {
  if (StringValidation.isEmptyOrNull(rawData?.firstName))
    throw new Error(`Missing First Name`);
  if (StringValidation.isEmptyOrNull(rawData?.lastName))
    throw new Error(`Missing Last Name`);
  if (StringValidation.isEmptyOrNull(rawData?.email))
    throw new Error(`Missing Email`);
  if (StringValidation.isEmptyOrNull(rawData?.phone))
    throw new Error(`Missing Phone Number`);
  if (StringValidation.isEmptyOrNull(rawData?.password))
    throw new Error(`Missing Password`);
  if (StringValidation.isEmptyOrNull(rawData?.userName))
    throw new Error(`Missing Username`);
  if (!NumberValidation.isNumber(rawData?.dob))
    throw new Error(`Missing Date of birth`);

  const dobDate = DateUtils.toMidnight(new Date(rawData.dob));
  const eighteenYearsAgo = DateUtils.subtractYears(new Date(), 18);

  if (dobDate.getTime() > eighteenYearsAgo.getTime())
    throw new Error(`Must be 18 years old or older`);

  return {
    userName: rawData.userName as string,
    firstName: rawData.firstName as string,
    lastName: rawData.lastName as string,
    email: rawData.email as string,
    phone: rawData.phone as string,
    password: rawData.password as string,
    dob: dobDate.getTime() as number,
  };
};

const loginValidation = (rawData: any) => {
  if (StringValidation.isEmptyOrNull(rawData?.email))
    throw new Error(`Missing Email`);
  if (StringValidation.isEmptyOrNull(rawData?.password))
    throw new Error(`Missing Password`);

  return {
    email: rawData.email as string,
    password: rawData.password as string,
  };
};

const userId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.userId))
    throw new Error(`Missing User Id`);

  return { userId: data.userId as string };
};

const userIds = (data: any) => {
  if (!data?.userIds || !Array.isArray(data?.userIds))
    throw new Error(`Missing user ids`);

  if (data?.all !== undefined && !BoolValidation.isBoolean(data.all))
    throw new Error(`Incorrect type 'all`);

  const userIds = data?.userIds;

  for (let userId of userIds) {
    if (StringValidation.isEmptyOrNull(userId))
      throw new Error(`Incorrect type`);
  }

  return {
    all: data?.all as boolean | undefined,
    userIds: userIds as string[],
  };
};

const mustBeAuth = async (data: any, session: Session = null) => {
  const { userId } = UserValidation.userId(data);
  const user = await UserDB.findByIdError(userId, session);
  return { userId, user };
};

const mustBePayoutAuth = async (data: any, session: Session = null) => {
  const userData = await mustBeAuth(data, session);
  if (!userData.user.payoutInfo.isValid)
    throw new Error(`User is not authorized to accept payments`);
  return userData;
};

const mustHavePayout = (user: IUser) => {
  if (!user.payoutInfo)
    throw new Error(`User is not authorized to accept payments`);
};

const updateUserInfo = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.firstName))
    throw new Error(`Missing First Name`);
  if (StringValidation.isEmptyOrNull(data?.lastName))
    throw new Error(`Missing Last Name`);
  if (StringValidation.isEmptyOrNull(data?.phone))
    throw new Error(`Missing Phone Number`);
  if (StringValidation.isEmptyOrNull(data?.userName))
    throw new Error(`Missing Username`);

  return {
    userName: data.userName as string,
    firstName: data.firstName as string,
    lastName: data.lastName as string,
    phone: data.phone as string,
  };
};

const addPaymentMethod = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.cardName))
    throw new Error(`Missing card name`);

  if (StringValidation.isEmptyOrNull(data?.cardHolderName))
    throw new Error(`Missing card holder name`);

  if (StringValidation.isEmptyOrNull(data?.paymentMethodId))
    throw new Error(`Missing method id`);

  if (!BoolValidation.isBoolean(data?.isDefault))
    throw new Error(`Missing default card status`);

  const cardDetails = PaymentValidation.cardDetails(data?.cardDetails);

  return {
    cardName: data.cardName as string,
    cardHolderName: data.cardHolderName as string,
    paymentMethodId: data.paymentMethodId as string,
    isDefault: data.isDefault as boolean,
    cardDetails,
  };
};

const viewNotifications = async (data: any, session: Session = null) => {
  // const notificationType = NotificationValidation.notificationType(data);
  const { userId, user } = await UserValidation.mustBeAuth(data, session);

  if (!data?.notificationIds || !Array.isArray(data.notificationIds))
    throw new Error(`Missing notification ids`);

  for (let id of data.notificationIds) {
    if (StringValidation.isEmptyOrNull(id))
      throw new Error(`Incorrect id type`);
  }

  return {
    userId,
    user,
    notificationIds: data.notificationIds as string[],
  };
};

const emitNotification = (rawData: any) => {
  const { userId } = UserValidation.userId(rawData);

  if (StringValidation.isEmptyOrNull(rawData.title))
    throw new Error(`Missing notification title`);

  const type = NotificationValidation.type(rawData);
  const action = NotificationValidation.action(rawData);
  const data = NotificationValidation.data(rawData);

  return {
    userId,
    title: rawData.title,
    type,
    action,
    data,
  };
};

const password = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.password))
    throw new Error(`Missing password`);

  return {
    password: data?.password,
  };
};

const payoutsSignUp = (data: any) => {
  const payoutData = PayoutValidation.createPayout(data);

  return {
    ...payoutData,
  };
};

const ipAddress = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.ip))
    throw new Error(`Missing ip address`);
  return { ip: data.ip as string };
};

const addBank = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.routingNumber))
    throw new Error(`Missing bank routing number`);
  if (StringValidation.isEmptyOrNull(data?.accountNumber))
    throw new Error(`Missing bank account number`);

  return {
    routingNumber: data.routingNumber,
    accountNumber: data.accountNumber,
  };
};

const UserValidation = {
  signUpValidation,
  loginValidation,
  userId,
  userIds,
  mustBeAuth,
  mustBePayoutAuth,
  mustHavePayout,
  updateUserInfo,
  addPaymentMethod,
  addBank,
  viewNotifications,
  emitNotification,
  password,
  payoutsSignUp,
  ipAddress,
};

export default UserValidation;
