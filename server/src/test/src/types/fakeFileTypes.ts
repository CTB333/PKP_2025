import { EnlistableStatus } from "../../../interfaces/enlistable";
import {
  NotificationAction,
  NotificationType,
} from "../../../interfaces/notifications";
import { ReviewType } from "../../../interfaces/reviews";

export type JSONFileType = {
  users: IFakeFileUser[];
  events: IFakeFileEvent[];
  services: IFakeFileService[];
  payments: IFakeFilePayment[];
  payouts: IFakeFilePayout[];
  reviews: IFakeFileReview[];
  notifications: IFakeFileNotification[];
  preserveDatabase?: boolean;
};

export enum FakeFileStripeSetup {
  Full = "Full",
  None = "None",
}

export type IFakeFileUser = {
  userId: string;
  events: string[];
  services: string[];
  payouts: string[];
  stripeSetup?: FakeFileStripeSetup;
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
    payment: FakeFileEventVendorPayment;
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

export type IFakeFilePayout = {
  payoutId: string;
  toUser: string;
  forEventIds: string[];
};

export type IFakeFileReview = {
  reviewId: string;
  authorId: string;
  subjectId: string;
  type: ReviewType;
  serviceId?: string;
  eventId?: string;
  rating?: number;
};

export type IFakeFileNotification = {
  toUserId: string;
  type: NotificationType;
  action: NotificationAction;
  title?: string;
  viewed?: boolean;
};
