import { EnlistableStatus } from "../../../interfaces/enlistable";
import { ReviewType } from "../../../interfaces/reviews";

export type JSONFileType = {
  users: IFakeFileUser[];
  events: IFakeFileEvent[];
  services: IFakeFileService[];
  payments: IFakeFilePayment[];
  payouts: IFakeFilePayout[];
  reviews: IFakeFileReview[];
};

export type IFakeFileUser = {
  userId: string;
  events: string[];
  services: string[];
  notifications: string[];
  payouts: string[];
};

type IFakeFileEventDate = {
  dateId: string;
  adjustBy: number;
};

export enum FakeFileEventVendorPayment {
  Partial = "Partial",
  Full = "Full",
  None = "None",
}

export type IFakeFileEvent = {
  eventId: string;
  organizerId: string;
  dates: IFakeFileEventDate[];
  address: number;
  vendors: {
    serviceId: string;
    dates: string[];
    status: EnlistableStatus;
    payment: string;
  }[];
  vendorCharge: number;
  vendorDepositCharge: number;
  vendorAppOpenUntil: IFakeFileEventDate;
};

export type IFakeFileService = {
  serviceId: string;
  organizerId: string;
  events: string[];
};

export type IFakeFilePayment = {};

export type IFakeFilePayout = {};

export type IFakeFileReview = {
  reviewId: string;
  authorId: string;
  subjectId: string;
  type: ReviewType;
  serviceId?: string;
  eventId?: string;
  rating?: number;
};
