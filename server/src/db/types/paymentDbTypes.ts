import { PaymentType } from "../../interfaces/payment";

export type CreatePaymentInput = {
  price: number;
  buyerId: string;
  sellerId: string;
  customerId: string;
  connectId: string;
  eventId: string;
  paymentType: PaymentType;
  paymentMethodId?: string;
  serviceId?: string;
  createdOn?: number;
};
