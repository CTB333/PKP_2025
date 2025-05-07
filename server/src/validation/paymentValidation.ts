import PaymentDB from "../db/paymentDb";
import { Session } from "../interfaces/mongo";
import {
  ICollectedCardDetails,
  IPayment,
  PaymentType,
} from "../interfaces/payment";
import { PaymentIntentMetaData } from "../services/types/stripeServiceTypes";
import AddressValidation from "./addressValidation";
import { BoolValidation } from "./boolValidation";
import EventValidation from "./eventValidation";
import NumberValidation from "./numberValidation";
import ServiceValidation from "./serviceValidation";
import StringValidation from "./stringValidation";
import UserValidation from "./userValidation";

const includesPrice = (data: any) => {
  if (!NumberValidation.isNumber(data?.price)) throw new Error(`Missing price`);

  return parseFloat(`${data.price}`);
};

const paymentInfo = (data: any) => {
  if (!BoolValidation.isBoolean(data.isPaid))
    throw new Error(`Invalid deposit information`);

  if (StringValidation.isEmptyOrNull(data.paymentId))
    throw new Error(`Invalid deposit information`);
  if (StringValidation.isEmptyOrNull(data.paymentIntentId))
    throw new Error(`Invalid deposit information`);
  if (StringValidation.isEmptyOrNull(data.paymentType))
    throw new Error(`Invalid deposit information`);

  if (!NumberValidation.isNumber(data.price))
    throw new Error(`Invalid deposit information`);
  if (!NumberValidation.isNumber(data.total))
    throw new Error(`Invalid deposit information`);
  if (!NumberValidation.isNumber(data.createdOn))
    throw new Error(`Invalid deposit information`);

  return {
    // isPaid: data.isPaid as boolean,
    paymentId: data.paymentId as string,
    // paymentIntentId: data.paymentIntentId as string,
    // paymentType: data.paymentType as PaymentType,
    price: data.price as number,
    total: data.total as number,
    createdOn: data.createdOn as number,
  };
};

const cardDetails = (data: any): ICollectedCardDetails => {
  if (StringValidation.isEmptyOrNull(data?.brand))
    throw new Error(`Missing card brand`);

  if (!NumberValidation.isNumber(data?.expirationMonth))
    throw new Error(`Missing expiration month`);
  if (!NumberValidation.isNumber(data?.expirationYear))
    throw new Error(`Missing expiration year`);
  if (!NumberValidation.isNumber(data?.last4))
    throw new Error(`Missing last four of card`);

  return {
    brand: data.brand as string,
    expirationMonth: data.expirationMonth as number,
    expirationYear: data.expirationYear as number,
    last4: data.last4 as string,
  };
};

const paymentMethodId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.paymentMethodId))
    throw new Error(`Missing payment method`);

  return {
    paymentMethodId: data.paymentMethodId as string,
  };
};

const updatePayment = async (data: any, session: Session = null) => {
  if (StringValidation.isEmptyOrNull(data?.cardHolderName))
    throw new Error(`Missing card holder name`);

  const shipping = AddressValidation.address(data?.shipping);

  const paymentInfo = await paymentExists(data, session);

  return {
    ...paymentInfo,
    cardHolderName: data.cardHolderName as string,
    shipping,
  };
};

const paymentExists = async (data: any, session: Session = null) => {
  if (StringValidation.isEmptyOrNull(data?.paymentId))
    throw new Error(`Missing payment id`);

  const payment = await PaymentDB.findByIdError(
    data.paymentId as string,
    session
  );

  return {
    payment,
    paymentId: data.paymentId as string,
  };
};

const confirmPaymentMethod = async (data: any, session: Session = null) => {
  const paymentInfo = await paymentExists(data, session);

  const { paymentMethodId } = PaymentValidation.paymentMethodId(data);

  return {
    ...paymentInfo,
    paymentMethodId,
  };
};

const getPayments = (data: any) => {
  if (!data?.paymentIds || !Array.isArray(data.paymentIds))
    throw new Error(`Missing payment ids`);

  if (data?.all && !BoolValidation.isBoolean(data.all))
    throw new Error(`Incorrect field type: all`);

  const paymentIds = data.paymentIds as any[];

  for (let paymentId of paymentIds) {
    if (StringValidation.isEmptyOrNull(paymentId))
      throw new Error(`Incorrect type payment ids`);
  }

  return {
    paymentIds: paymentIds as string[],
    all: data?.all as boolean | undefined,
  };
};

const paymentId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.paymentId))
    throw new Error(`Missing payment id`);

  return data.paymentId as string;
};

const paymentIds = (data: any) => {
  if (!data?.paymentIds || !Array.isArray(data.paymentIds))
    throw new Error(`Missing payments`);

  const paymentIds: any[] = data.paymentIds;

  for (let paymentId of paymentIds) {
    if (StringValidation.isEmptyOrNull(paymentId))
      throw new Error(`Incorrect type`);
  }

  return paymentIds as string[];
};

const paymentIntentMetaData = (data: any) => {
  const { eventId } = EventValidation.eventId(data);
  const { userId } = UserValidation.userId(data);
  const paymentId = PaymentValidation.paymentId(data);

  if (!StringValidation.isEmptyOrNull(data?.type))
    throw new Error(`Missing payment intent type`);

  const type = data?.type as PaymentType;
  let serviceId = undefined;

  if (data?.serviceId) {
    serviceId = ServiceValidation.serviceId(data).serviceId;
  }

  const metaData: PaymentIntentMetaData = {
    serviceId,
    paymentId,
    eventId,
    userId,
    type,
  };

  return metaData;
};

const instantPayout = (data: any) => {
  if (!BoolValidation.isBoolean(data?.instant))
    throw new Error(`Missing instant field`);

  return data?.instant as boolean;
};

const PaymentValidation = {
  getPayments,
  includesPrice,
  paymentInfo,
  cardDetails,
  paymentMethodId,
  paymentId,
  paymentIds,
  updatePayment,
  confirmPaymentMethod,
  paymentIntentMetaData,
  instantPayout,
};

export default PaymentValidation;
