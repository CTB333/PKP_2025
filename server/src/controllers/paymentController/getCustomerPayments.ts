import PaymentDB from "../../db/paymentDb";
import { IPayment } from "../../interfaces/payment";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { payments: IPayment[] }) => void;

const getCustomerPayments = (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { userId } = UserValidation.userId(rawData);

          const payments = (
            await PaymentDB.findPaymentsByCustomer(userId, session)
          ).map((payment) => payment.toPayment());

          onSuccess({ payments });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getCustomerPayments;
