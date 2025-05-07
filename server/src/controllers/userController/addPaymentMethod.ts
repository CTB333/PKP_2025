import UserDB from "../../db/userDb";
import { CardDetails } from "../../models/paymentModel";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";
import { OnUserSuccess } from "./types";

const addPaymentMethod = (
  rawData: any,
  onSuccess: OnUserSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { userId } = UserValidation.userId(rawData);
          const {
            cardName,
            cardHolderName,
            isDefault,
            cardDetails,
            paymentMethodId,
          } = UserValidation.addPaymentMethod(rawData);

          let user = await UserDB.addPaymentMethod(
            userId,
            new CardDetails({
              ...cardDetails,
              cardName,
              paymentMethodId,
              cardHolderName,
              default: false,
            }),
            session
          );

          if (isDefault)
            user = await UserDB.setDefaultPaymentMethod(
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

export default addPaymentMethod;
