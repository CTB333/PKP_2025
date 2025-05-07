import { IPayment } from "./payment";

export enum EnlistableType {
  ServiceApplication = "ServiceApplication",
}

export enum EnlistableStatus {
  Waiting = "Waiting",
  Rejected = "Rejected",
  Accepted = "Accepted",
}

export type IEnlistable = {
  applicantId: string;
  status: EnlistableStatus;
  type: EnlistableType;
};

export type IEnlistableService = IEnlistable & {
  serviceId: string;
  dates: string[];

  depositId?: string;
  paymentId?: string;
};

export const EnlistableStatusValues = Object.values(EnlistableStatus);
