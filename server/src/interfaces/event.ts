import { IAddress } from "./address";
import { IEventDate } from "./dates";
import { IEnlistable, IEnlistableService } from "./enlistable";
import { IPrice } from "./price";

export type IEvent = {
  eventId: string;
  title: string;
  desc: string;
  dates: IEventDate[];
  organizerId: string;
  image: string;
  imageCrop?: string;
  address: IAddress;

  vendors: IEnlistableService[];
  vendorDesc: string;
  vendorCategories: string[];
  vendorAppOpenUntil: number;

  pricing: IPrice[];

  vendorCharge: number;
  vendorDepositCharge: number;
  vendorsMustPay: boolean;
  vendorsMustPayDeposit: boolean;

  lastUpdated: number;
};
