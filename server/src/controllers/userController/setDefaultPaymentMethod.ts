import UserDB from "../../db/userDb";
import TryCatch from "../../utils/TryCatch";
import PaymentValidation from "../../validation/paymentValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";
import { OnUserSuccess } from "./types";

const setDefaultPaymentMethod = (
  rawData: any,
  onSuccess: OnUserSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { userId } = UserValidation.userId(rawData);
          const { paymentMethodId } =
            PaymentValidation.paymentMethodId(rawData);

          const user = await UserDB.setDefaultPaymentMethod(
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

export default setDefaultPaymentMethod;
