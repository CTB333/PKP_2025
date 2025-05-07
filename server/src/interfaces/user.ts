import { INotification } from "./notifications";
import { IPaymentInfo } from "./payment";
import { IBankAccount, IPayoutInfo } from "./payout";

export type IUser = {
  userId: string;
  userName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: number;
  password: string;

  events: string[];
  services: string[];

  paymentInfo: IPaymentInfo;
  bankAccount: IBankAccount;
  payoutInfo: IPayoutInfo;

  notifications: INotification[];
};
