import { produce } from "immer";
import { MongoDoc, Session } from "../interfaces/mongo";
import { IUser } from "../interfaces/user";
import { User, UserModel } from "../models/userModel";
import Log from "../utils/Log";
import { CardDetails } from "../models/paymentModel";
import {
  INotification,
  NotificationAction,
  NotificationType,
} from "../interfaces/notifications";
import { Notification } from "../models/notificationModel";
import UniqueId from "../utils/UniqueId";
import {
  IPayout,
  PayoutInfoBuisnessType,
  PayoutInfoStructure,
} from "../interfaces/payout";
import { BankAccount, Payout, PayoutInfo } from "../models/payoutModel";
import { ICardDetails } from "../interfaces/payment";

const createUser = async (data: IUser, session: Session = null) => {
  const userData = new User(data);
  const user = (await UserModel.create([userData], { session }))[0]!;
  return user as MongoDoc<User>;
};

const organizeEvent = async (
  eventId: string,
  userId: string,
  session: Session = null
) => {
  const user = await findByIdError(userId, session);
  if (user.events.includes(eventId))
    throw new Error(`User has allready organized event`);
  user.events.push(eventId);
  await user.save({ session });
  return user;
};

const findByEmail = async (email: string, session: Session = null) => {
  const user = await UserModel.findOne({ email });
  if (user) return user as MongoDoc<User>;
  return undefined;
};

const findById = async (userId: string, session: Session = null) => {
  const user = await UserModel.findOne({ userId }).session(session);
  if (user) return user as MongoDoc<User>;
  return undefined;
};

const findByIds = async (userIds: string[], session: Session = null) => {
  const users = (await Promise.all(
    userIds.map(async (userId) => await findByIdError(userId, session))
  )) as MongoDoc<User>[];
  return users;
};

const findAll = async (session: Session = null) => {
  const users = (await UserModel.find().session(session)) ?? [];
  return users as MongoDoc<User>[];
};

const findByUsername = async (userName: string, session: Session = null) => {
  const user = await UserModel.findOne({ userName }).session(session);
  if (user) return user as MongoDoc<User>;
  return undefined;
};

const findByIdError = async (userId: string, session: Session = null) => {
  const user = await findById(userId, session);
  if (!user) throw new Error(`User ${userId} could not be found`);
  return user;
};

const addService = async (
  userId: string,
  serviceId: string,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);
  if (!user.services.includes(serviceId)) user.services.push(serviceId);
  user = await user.save();
  return user;
};

const updateUserInfo = async (
  userId: string,
  data: {
    userName: string;
    firstName: string;
    lastName: string;
    phone: string;
  },
  session: Session = null
) => {
  let user = await findByIdError(userId, session);
  const duplicateUsername = await findByUsername(data.userName);

  if (duplicateUsername && data.userName !== user.userName)
    throw new Error(`Username allready exists, please choose another`);

  user.userName = data.userName;
  user.firstName = data.firstName;
  user.lastName = data.lastName;
  user.phone = data.phone;

  user = await user.save({ session });
  return user;
};

const removeUserEvent = async (
  userId: string,
  eventId: string,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  user.events = produce(user.events, (draft) =>
    draft.filter((evId) => evId !== eventId)
  );

  user = await user.save({ session });
  return user;
};

const search = async (query: string, session: Session = null) => {
  const users = await UserModel.find({
    $or: [
      { userName: { $regex: ".*" + query + ".*", $options: "i" } },
      { firstName: { $regex: ".*" + query + ".*", $options: "i" } },
      { lastName: { $regex: ".*" + query + ".*", $options: "i" } },
    ],
  }).session(session);

  return users as MongoDoc<User>[];
};

const addPaymentMethod = async (
  userId: string,
  cardDetails: CardDetails,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  user.paymentInfo.paymentMethods.push(cardDetails);

  user = await user.save({ session });

  return user;
};

const setPaymentMethods = async (
  userId: string,
  cardDetails: ICardDetails[],
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  user.paymentInfo.paymentMethods = cardDetails;

  user = await user.save({ session });
  return user;
};

const setDefaultPaymentMethod = async (
  userId: string,
  paymentMethodId: string,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  const index = user.paymentInfo.paymentMethods.findIndex(
    (method) => method.paymentMethodId === paymentMethodId
  );
  if (index === -1) throw new Error(`Payment method does not exist on account`);

  const oldIndex = user.paymentInfo.paymentMethods.findIndex(
    (method) => method.default
  );
  if (oldIndex !== -1) {
    const oldDefault = produce(
      new CardDetails(user.paymentInfo.paymentMethods[oldIndex]),
      (draft) => {
        draft.default = false;
      }
    );
    user.paymentInfo.paymentMethods = produce(
      user.paymentInfo.paymentMethods,
      (draft) => {
        draft[oldIndex] = oldDefault;
      }
    );
  }

  const method = produce(
    new CardDetails(user.paymentInfo.paymentMethods[index]),
    (draft) => {
      draft.default = true;
    }
  );
  user.paymentInfo.paymentMethods = produce(
    user.paymentInfo.paymentMethods,
    (draft) => {
      draft[index] = method;
    }
  );

  user = await user.save({ session });

  return user;
};

const deletePaymentMethod = async (
  userId: string,
  paymentMethodId: string,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  user.paymentInfo.paymentMethods = user.paymentInfo.paymentMethods.filter(
    (method) => method.paymentMethodId !== paymentMethodId
  );

  user = await user.save({ session });

  return user;
};

const addRefund = async (
  userId: string,
  refundId: string,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  user.paymentInfo.refundIds.push(refundId);

  user = await user.save({ session });
  return user;
};

const createNotification = async (
  userId: string,
  data: {
    title: string;
    type: NotificationType;
    action: NotificationAction;
    data?: INotification["data"];
  },
  session: Session = null
) => {
  let notification: INotification = {
    notificationId: UniqueId(),
    title: data.title,
    action: data.action,
    type: data.type,
    data: data.data,
    viewed: false,
    createdOn: new Date().getTime(),
  };

  const user = await addNotification(userId, notification, session);

  return { user, notification };
};

const addNotification = async (
  userId: string,
  notification: INotification,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  user.notifications.push(new Notification(notification));

  user = await user.save({ session });
  return user;
};

const viewNotifications = async (
  userId: string,
  notificationIds: string[],
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  for (let notificationId of notificationIds) {
    let notification = user.notifications.find(
      (n) => n.notificationId === notificationId
    );
    if (!notification) continue;

    notification.viewed = true;
    notification.viewedAt = new Date().getTime();
  }

  user = await user.save({ session });
  return user;
};

const viewByNotificationType = async (
  userId: string,
  type: NotificationType,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  let notificationIdsWithType = user.notifications
    .filter((notif) => notif.type === type && !notif.viewed)
    .map((notif) => notif.notificationId);
  user = await viewNotifications(userId, notificationIdsWithType, session);

  return user;
};

const removeUserService = async (
  userId: string,
  serviceId: string,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  user.services = user.services.filter((service) => service !== serviceId);

  user = await user.save({ session });
  return user;
};

const updatePassword = async (
  userId: string,
  password: string,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  user.password = password;

  user = await user.save({ session });
  return user;
};

const createPayoutInfo = async (
  userId: string,
  {
    taxId,
    connectId,
    bankAccount,
    buisnessType,
    structure,
    companyName,
    companyUrl,
  }: {
    taxId: string;
    connectId: string;
    bankAccount?: BankAccount;
    buisnessType: PayoutInfoBuisnessType;
    structure?: PayoutInfoStructure;
    companyName?: string;
    companyUrl?: string;
  },
  session: Session
) => {
  let user = await findByIdError(userId, session);
  let payoutInfo: PayoutInfo | undefined = undefined;

  if (buisnessType === PayoutInfoBuisnessType.Individual) {
    payoutInfo = new PayoutInfo({
      connectId,
      taxId,
      buisnessType,
      structure: "",
      companyName: "",
      companyUrl: "",
      hasUrl: false,
      isValid: true,
      payouts: [],
    });
  } else {
    payoutInfo = new PayoutInfo({
      connectId,
      taxId,
      buisnessType,
      structure: structure as PayoutInfoStructure,
      companyName: companyName as string,
      companyUrl: companyUrl ?? "",
      hasUrl: companyUrl !== undefined && companyUrl !== "",
      isValid: true,
      payouts: [],
    });
  }

  user.payoutInfo = payoutInfo;

  if (bankAccount) user.bankAccount = bankAccount;

  user = await user.save({ session });
  return user;
};

const addBankAccount = async (
  userId: string,
  bankAccount: BankAccount,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  user.bankAccount = bankAccount;

  user = await user.save({ session });
  return user;
};

const addPayout = async (
  userId: string,
  payout: IPayout,
  session: Session = null
) => {
  let user = await findByIdError(userId, session);

  if (!user.payoutInfo) return user;

  user.payoutInfo.payouts.push(new Payout(payout));

  user = await user.save({ session });
  return user;
};

const UserDB = {
  createUser,

  organizeEvent,
  removeUserEvent,

  findByEmail,
  findById,
  findByIdError,
  findByIds,
  findAll,

  updateUserInfo,
  updatePassword,

  setPaymentMethods,
  addPaymentMethod,
  setDefaultPaymentMethod,
  deletePaymentMethod,

  addBankAccount,

  createPayoutInfo,
  addPayout,

  addRefund,

  search,

  createNotification,
  addNotification,
  viewNotifications,
  viewByNotificationType,

  addService,
  removeUserService,
};

export default UserDB;
