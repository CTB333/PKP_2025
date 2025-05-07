import PaymentDB from "../../db/paymentDb";
import { IPayment } from "../../interfaces/payment";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import PaymentValidation from "../../validation/paymentValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { payments: IPayment[] }) => void;

const getPayments = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { paymentIds, all } = PaymentValidation.getPayments(rawData);

          const payments = (await PaymentDB.findAll(session))
            .map((payment) => payment.toPayment())
            .filter((payment) =>
              all ? true : paymentIds.includes(payment.paymentId)
            );

          onSuccess({ payments });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getPayments;
