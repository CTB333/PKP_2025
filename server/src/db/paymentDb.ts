import { MongoDoc, Session } from "../interfaces/mongo";
import { IPayment, PaymentStatus } from "../interfaces/payment";
import { Payment, PaymentModel } from "../models/paymentModel";
import StripeService from "../services/stripeService";
import { PaymentIntentMetaData } from "../services/types/stripeServiceTypes";
import Log from "../utils/Log";
import PaymentCalculator from "../utils/paymentCalculator";
import UniqueId from "../utils/UniqueId";
import { CreatePaymentInput } from "./types/paymentDbTypes";

/**
 * Finds a payment by its unique ID.
 * @param paymentId - The unique identifier of the payment.
 * @param session - Optional database session.
 */
const findById = async (paymentId: string, session: Session = null) => {
  const payment = await PaymentModel.findOne({ paymentId }).session(session);
  return payment as MongoDoc<Payment> | undefined;
};

/**
 * Finds a payment by its unique ID and throws an error if not found.
 * @param paymentId - The unique identifier of the payment.
 * @param session - Optional database session.
 * @throws Error if the payment does not exist.
 */
const findByIdError = async (paymentId: string, session: Session = null) => {
  const payment = await findById(paymentId, session);
  if (!payment) throw new Error(`Payment does not exist`);
  return payment as MongoDoc<Payment>;
};

/**
 * Retrieves all payments associated with a specific event that have been paid.
 * @param eventId - The unique identifier of the event.
 * @param session - Optional database session.
 */
const findPaymentsByEvent = async (
  eventId: string,
  session: Session = null
) => {
  const payments = await PaymentModel.find({
    eventId,
    status: PaymentStatus.Paid,
  }).session(session);
  return payments as MongoDoc<Payment>[];
};

/**
 * Retrieves all payments made by a specific customer.
 * @param customerId - The unique identifier of the customer.
 * @param session - Optional database session.
 */
const findPaymentsByCustomer = async (
  customerId: string,
  session: Session = null
) => {
  const payments = await PaymentModel.find({
    buyerId: customerId,
  }).session(session);
  return payments as MongoDoc<Payment>[];
};

/**
 * Retrieves all payments in the database.
 * @param session - Optional database session.
 */
const findAll = async (session: Session = null) => {
  const payments = (await PaymentModel.find({}).session(session)) ?? [];
  return payments;
};

/**
 * Retrieves multiple payments by their unique IDs.
 * @param paymentIds - An array of payment IDs.
 * @param session - Optional database session.
 */
const getPayments = async (paymentIds: string[], session: Session = null) => {
  const payments = [];

  for await (let paymentId of paymentIds) {
    const payment = await findByIdError(paymentId, session);
    payments.push(payment);
  }

  return payments;
};

/**
 * Creates a new payment and initializes a Stripe payment intent.
 * @param {CreatePaymentInput} param - Payment details including price, buyer, seller, and event info.
 * @param {Session} [session=null] - Optional database session.
 */
const createPayment = async (
  {
    price, // Ex. 13.52
    sellerId,
    buyerId,
    customerId,
    connectId,
    paymentMethodId,
    paymentType,
    eventId,
    serviceId,
    createdOn,
  }: CreatePaymentInput,
  session: Session = null
) => {
  const paymentId = UniqueId();

  const feeInfo = getFees(price);
  const { processingFee, applicationFee, total, originalPrice } = feeInfo;

  const metaData: PaymentIntentMetaData = {
    eventId,
    paymentId,
    serviceId,
    type: paymentType,
    userId: buyerId,
  };

  const { paymentIntentId, clientSecret } =
    await StripeService.createPaymentIntent({
      customerId,
      connectId,
      paymentMethodId,
      pricing: {
        original: originalPrice,
        appFee: applicationFee,
        processing: processingFee,
        total: total,
      },
      metaData,
    });

  const paymentModel: IPayment = {
    paymentId,
    buyerId,
    sellerId,
    processingId: paymentIntentId,
    status: PaymentStatus.Processing,
    paymentType,
    collected: false,
    price,
    processingFee,
    applicationFee,
    total,
    eventId,
    createdOn: createdOn ?? new Date().getTime(),
  };

  const payment = (
    await PaymentModel.create([paymentModel], { session })
  )[0] as MongoDoc<Payment>;

  return {
    paymentId,
    paymentIntentId,
    clientSecret,
    payment,
  };
};

/**
 * Calculates application and processing fees for a given price.
 * @param {number} originalPrice - The original price before fees.
 */
const getFees = (originalPrice: number) => {
  const { fee: applicationFee, total: withApplicationFee } =
    PaymentCalculator.calcApplicationFee(originalPrice);
  const { fee: processingFee, total } = PaymentCalculator.calcStripeFee(
    withApplicationFee,
    "usd"
  );

  return {
    originalPrice,
    applicationFee,
    processingFee,
    totalFee: applicationFee + processingFee,
    total,
  };
};

/**
 * Updates the status of a payment.
 * @param {string} paymentId - The unique identifier of the payment.
 * @param {PaymentStatus} status - The new status of the payment.
 * @param {Session} [session=null] - Optional database session.
 */
const updatePaymentStatus = async (
  paymentId: string,
  status: PaymentStatus,
  session: Session = null
) => {
  let payment = await findByIdError(paymentId, session);

  payment.status = status;

  payment = await payment.save({ session });
  return payment;
};

/**
 * Marks a payment as refunded and updates the refund ID.
 * @param {string} paymentId - The unique identifier of the payment.
 * @param {string} refundId - The refund transaction ID.
 * @param {Session} [session=null] - Optional database session.
 */
const refunded = async (
  paymentId: string,
  refundId: string,
  session: Session = null
) => {
  let payment = await updatePaymentStatus(
    paymentId,
    PaymentStatus.Refunded,
    session
  );
  payment.refundId = refundId;
  payment = await payment.save({ session });
  return payment;
};

/**
 * Initiates a refund for a payment if it has not been refunded already.
 * @param {string} paymentId - The unique identifier of the payment.
 * @param {Session} [session=null] - Optional database session.
 */
const refundById = async (paymentId: string, session: Session = null) => {
  let payment = await PaymentDB.findByIdError(paymentId, session);
  if (payment.refundId) return payment;
  const refundId = await StripeService.refundPayment(payment);
  payment = await PaymentDB.refunded(paymentId, refundId, session);
  return payment;
};

/**
 * Marks a payment as collected and assigns a payout ID.
 * @param {string} paymentId - The unique identifier of the payment.
 * @param {string} payoutId - The payout transaction ID.
 * @param {Session} [session=null] - Optional database session.
 */
const paymentCollected = async (
  paymentId: string,
  payoutId: string,
  session: Session = null
) => {
  let payment = await findByIdError(paymentId, session);

  payment.collected = true;
  payment.payoutId = payoutId;

  payment = await payment.save({ session });
  return payment;
};

const PaymentDB = {
  findById,
  findByIdError,
  findPaymentsByEvent,
  findPaymentsByCustomer,
  findAll,
  getPayments,
  createPayment,
  getFees,
  updatePaymentStatus,
  paymentCollected,
  refunded,
  refundById,
};

export default PaymentDB;
