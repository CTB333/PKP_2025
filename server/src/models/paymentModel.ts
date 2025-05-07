import {
  getModelForClass,
  modelOptions,
  prop,
  PropType,
} from "@typegoose/typegoose";
import {
  ICardDetails,
  IPayment,
  IPaymentInfo,
  PaymentStatus,
  PaymentType,
} from "../interfaces/payment";
import { immerable } from "immer";

@modelOptions({ schemaOptions: { collection: "Payments" } })
export class Payment implements IPayment {
  @prop({ type: String, required: true })
  paymentId: string;
  @prop({ type: String, required: true })
  buyerId: string;
  @prop({ type: String, required: true })
  sellerId: string;
  @prop({ type: String, required: true })
  processingId: string;
  @prop({ type: String, required: false })
  refundId?: string | undefined;
  @prop({ type: String, required: false })
  eventId?: string | undefined;
  @prop({ type: String, required: false })
  payoutId?: string | undefined;

  @prop({ type: String, required: true })
  status: PaymentStatus;
  @prop({ type: String, required: true })
  paymentType: PaymentType;
  @prop({ type: Boolean, required: true })
  collected: boolean;

  @prop({ type: Number, required: true })
  price: number;
  @prop({ type: Number, required: true })
  processingFee: number;
  @prop({ type: Number, required: true })
  applicationFee: number;
  @prop({ type: Number, required: true })
  total: number;
  @prop({ type: Number, required: true })
  createdOn: number;

  constructor(props: IPayment) {
    this.paymentId = props.paymentId;
    this.buyerId = props.buyerId;
    this.sellerId = props.sellerId;
    this.processingId = props.processingId;
    this.refundId = props.refundId;
    this.eventId = props.eventId;
    this.payoutId = props.payoutId;
    this.status = props.status;
    this.paymentType = props.paymentType;
    this.collected = props.collected;
    this.price = props.price;
    this.processingFee = props.processingFee;
    this.applicationFee = props.applicationFee;
    this.total = props.total;
    this.createdOn = props.createdOn;
  }

  toPayment() {
    return new Payment(this);
  }
}

export class PaymentInfo implements IPaymentInfo {
  @prop({ type: String, required: false })
  customerId: string;
  @prop(
    { type: () => [CardDetails], required: true, _id: false },
    PropType.ARRAY
  )
  paymentMethods: ICardDetails[];
  @prop({ type: () => [String], required: true, _id: false }, PropType.ARRAY)
  refundIds: string[];

  constructor(props: IPaymentInfo) {
    this.customerId = props.customerId;
    this.paymentMethods = props.paymentMethods;
    this.refundIds = props.refundIds;
  }

  toPaymentInfo() {
    return new PaymentInfo(this);
  }
}

export class CardDetails implements ICardDetails {
  [immerable] = true;
  @prop({ type: String, required: true })
  paymentMethodId: string;
  @prop({ type: String, required: true })
  cardName: string;
  @prop({ type: String, required: true })
  cardHolderName: string;
  @prop({ type: String, required: true })
  last4: string;
  @prop({ type: Number, required: true })
  expirationMonth: number;
  @prop({ type: Number, required: true })
  expirationYear: number;
  @prop({ type: String, required: true })
  brand: string;
  @prop({ type: Boolean, required: true })
  default: boolean;

  constructor(props: ICardDetails) {
    this[immerable] = true;
    this.paymentMethodId = props.paymentMethodId;
    this.cardHolderName = props.cardHolderName;
    this.cardName = props.cardName;
    this.last4 = props.last4;
    this.expirationMonth = props.expirationMonth;
    this.expirationYear = props.expirationYear;
    this.brand = props.brand;
    this.default = props.default;
  }

  toCardDetails() {
    return new CardDetails(this);
  }
}

export const PaymentModel = getModelForClass(Payment);
