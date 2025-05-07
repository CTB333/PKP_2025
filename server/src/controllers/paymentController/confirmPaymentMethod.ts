import StripeService from "../../services/stripeService";
import TryCatch from "../../utils/TryCatch";
import PaymentValidation from "../../validation/paymentValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = () => void;

const confirmPaymentMethod = (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { payment, paymentMethodId } =
            await PaymentValidation.confirmPaymentMethod(rawData, session);

          await StripeService.confirmPaymentMethod(
            payment.processingId,
            paymentMethodId
          );

          onSuccess();
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default confirmPaymentMethod;
