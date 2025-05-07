import {
  PropType,
  getModelForClass,
  index,
  modelOptions,
  prop,
} from "@typegoose/typegoose";
import { IUser } from "../interfaces/user";
import { IPaymentInfo } from "../interfaces/payment";
import { PaymentInfo } from "./paymentModel";
import { INotification } from "../interfaces/notifications";
import { Notification } from "./notificationModel";
import {
  IBankAccount,
  IPayoutInfo,
  PayoutInfoBuisnessType,
} from "../interfaces/payout";
import { BankAccount, PayoutInfo } from "./payoutModel";
@modelOptions({
  schemaOptions: {
    collection: "Users",
  },
})
@index({ email: 1, userId: 1, userName: 1 }, { unique: true })
export class User implements IUser {
  @prop({ type: String, required: true, unique: true })
  userId: string;
  @prop({ type: String, required: true, unique: true })
  userName: string;
  @prop({ type: String, required: true, unique: true })
  email: string;
  @prop({ type: String, required: true })
  firstName: string;
  @prop({ type: String, required: true })
  lastName: string;
  @prop({ type: String, required: true })
  phone: string;
  @prop({ type: Number, required: true })
  dob: number;
  @prop({ type: String, required: true })
  password: string;

  @prop({ type: String, required: true, default: [] }, PropType.ARRAY)
  events: string[];
  @prop({ type: String, required: true, default: [] }, PropType.ARRAY)
  services: string[];

  @prop({ type: PaymentInfo, required: true, _id: false })
  paymentInfo: IPaymentInfo;
  @prop({ type: BankAccount, required: true, _id: false })
  bankAccount: IBankAccount;
  @prop({
    type: PayoutInfo,
    required: true,
    _id: false,
  })
  payoutInfo: IPayoutInfo;

  @prop(
    { type: () => [Notification], required: true, default: [], _id: false },
    PropType.ARRAY
  )
  notifications: INotification[];

  constructor(props: IUser) {
    this.userId = props.userId;
    this.userName = props.userName;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.email = props.email;
    this.phone = props.phone;
    this.dob = props.dob;
    this.password = props.password;
    this.events = props.events;
    this.services = props.services;
    this.paymentInfo = props.paymentInfo;
    this.payoutInfo = props.payoutInfo;
    this.bankAccount = props.bankAccount;
    this.notifications = props.notifications;
  }

  toUser() {
    return new User(this);
  }
}

export const UserModel = getModelForClass(User);
