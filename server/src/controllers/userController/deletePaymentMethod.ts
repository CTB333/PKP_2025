import UserDB from "../../db/userDb";
import StripeService from "../../services/stripeService";
import TryCatch from "../../utils/TryCatch";
import PaymentValidation from "../../validation/paymentValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {}) => void;

const deletePaymentMethod = (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { userId } = UserValidation.userId(rawData);
          const { paymentMethodId } =
            PaymentValidation.paymentMethodId(rawData);

          await StripeService.deletePaymentMethod(paymentMethodId);
          const user = await UserDB.deletePaymentMethod(
            userId,
            paymentMethodId,
            session
          );

          onSuccess({ user: user.toUser() });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default deletePaymentMethod;
