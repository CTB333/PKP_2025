import { IAddress } from "../../interfaces/address";
import { ICreateDate } from "../../interfaces/dates";
import { IServiceDatesDto } from "../../interfaces/service";

export type IEditEventParams = {
  title: string;
  desc: string;
  image: string;
  imageCrop?: string;
  dates: ICreateDate[];
  address: IAddress;
  vendorDesc: string;
  vendorCategories: string[];

  vendorAppOpenUntil: number;
  vendorCharge: number;
  vendorDepositCharge: number;
  vendorsMustPay: boolean;
  vendorsMustPayDeposit: boolean;
};

export type AddVendorParams = {
  eventId: string;
  applicantId: string;
  serviceDate: IServiceDatesDto;
  depositId?: string;
  paymentId?: string;
};
