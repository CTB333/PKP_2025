import StripeService from "../../services/stripeService";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { setupIntent: string }) => void;

const createMethod = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { user } = await UserValidation.mustBeAuth(rawData, session);

          const setupIntent = await StripeService.createSetupIntent({
            customerId: user.paymentInfo.customerId,
          });

          onSuccess({ setupIntent });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default createMethod;
