import PaymentDB from "../../db/paymentDb";
import StripeService from "../../services/stripeService";
import TryCatch from "../../utils/TryCatch";
import PaymentValidation from "../../validation/paymentValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {}) => void;

const refundPayment = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  await TryCatch(
    async () => {
      const metaData = PaymentValidation.paymentIntentMetaData(rawData);

      await PaymentDB.refundById(metaData.paymentId);

      onSuccess(metaData);
    },
    async (err) => {
      onError(err);
    }
  );

export default refundPayment;
