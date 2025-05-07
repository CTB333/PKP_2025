import { IAddress } from "../../interfaces/address";
import { PaymentType } from "../../interfaces/payment";

export type CreatePaymentParams = {
  customerId: string;
  connectId: string;
  pricing: {
    total: number;
    appFee: number;
    original: number;
    processing: number;
  };
  paymentMethodId?: string;
  metaData?: PaymentIntentMetaData;
};

export type ConfirmPaymentIntent = {
  customerId: string;
  price: number;
  paymentMethodId: string;
  metaData: PaymentIntentMetaData;
};

export type CreatePaymentResponse = {
  paymentId: string;
  ephKey: string;
  intent: string;
};

export type CreateSetupIntentParams = {
  customerId: string;
};

export type CreateSetupIntentResponse = {
  setupIntent: string;
};

export type PaymentIntentMetaData = {
  eventId: string;
  paymentId: string;
  userId: string;
  type: PaymentType;

  serviceId?: string;
};

export type UpdatePaymentIntentParams = {
  cardHolderName?: string;
  shipping?: IAddress;
  metaData?: PaymentIntentMetaData;
};
