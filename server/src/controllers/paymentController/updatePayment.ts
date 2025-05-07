import StripeService from "../../services/stripeService";
import TryCatch from "../../utils/TryCatch";
import PaymentValidation from "../../validation/paymentValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = () => void;

const updatePayment = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { paymentId, payment, shipping, cardHolderName } =
            await PaymentValidation.updatePayment(rawData, session);

          await StripeService.updatePaymentIntent(payment.processingId, {
            cardHolderName,
            shipping,
          });

          onSuccess();
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default updatePayment;
