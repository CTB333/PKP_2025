import confirmPaymentMethod from "./confirmPaymentMethod";
import createMethod from "./createMethod";
import getPayments from "./getPayments";
import getPaymentsForEvents from "./getPaymentsForEvents";
import initKeys from "./initKeys";
import createPayout from "./createPayout";
import refundPayment from "./refundPayment";
import updatePayment from "./updatePayment";
import getCustomerPayments from "./getCustomerPayments";

const PaymentController = {
  getPayments,
  updatePayment,
  confirmPaymentMethod,
  refundPayment,
  initKeys,
  createMethod,
  getPaymentsForEvents,
  getCustomerPayments,
  createPayout,
};

export default PaymentController;
