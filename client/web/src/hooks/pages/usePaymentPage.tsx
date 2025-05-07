import { useParams } from "react-router";
import { useEventsContext, usePaymentsContext } from "../../providers";
import { PaymentType } from "../../interfaces";

export const usePaymentPage = () => {
  const { paymentId } = useParams();
  const { payments } = usePaymentsContext();
  const { events } = useEventsContext();

  const payment = payments.find((payment) => payment.paymentId === paymentId);
  const event = events.find((event) => event.eventId === payment?.eventId);

  const eventPayment = event?.vendors.find(
    (vendor) =>
      (vendor.depositId && vendor.depositId === paymentId) ||
      (vendor.paymentId && vendor.paymentId === paymentId)
  );
  const isDeposit = payment?.paymentType === PaymentType.VendorDeposit;
  const isVendorPayment = payment?.paymentType === PaymentType.VendorFee;

  return {
    payment,
    event,
    eventPayment,
    isDeposit,
    isVendorPayment,
    // isEventPayment,
  };
};
