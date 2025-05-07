export enum PaymentStatus {
  Failed = "Failed",
  Processing = "Processing",
  Paid = "Paid",
  Refunded = "Refunded",
}

export enum PaymentType {
  VendorDeposit = "Vendor Deposit",
  VendorFee = "Vendor Fee",
}

export type IPayment = {
  paymentId: string;
  buyerId: string;
  sellerId: string;
  processingId: string;
  refundId?: string;
  eventId?: string;
  payoutId?: string;

  status: PaymentStatus;
  paymentType: PaymentType;
  collected: boolean;

  price: number; // actual price before any additions
  processingFee: number; // stripe fee
  applicationFee: number; // our cut
  total: number; // total

  createdOn: number;
};

export type IPaymentInfo = {
  customerId: string;
  paymentMethods: ICardDetails[];
  refundIds: string[];
};

export enum CardBrands {
  Visa = "Visa",
}

export type ICollectedCardDetails = {
  last4: string;
  expirationMonth: number;
  expirationYear: number;
  brand: string;
};

export type ICardDetails = ICollectedCardDetails & {
  paymentMethodId: string;
  cardName: string;
  cardHolderName: string;
  default: boolean;
};
