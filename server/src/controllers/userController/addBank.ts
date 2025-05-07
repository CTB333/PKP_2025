import UserDB from "../../db/userDb";
import StripeService from "../../services/stripeService";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {}) => void;

const addBank = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { accountNumber, routingNumber } =
            UserValidation.addBank(rawData);
          const { user: oldUser, userId } = await UserValidation.mustBeAuth(
            rawData,
            session
          );

          if (!oldUser.payoutInfo)
            throw new Error(`Account must be set up to accept payouts first`);

          const bankAccount = await StripeService.createBankAccount({
            routingNumber,
            accountNumber,
            connectId: oldUser.payoutInfo.connectId,
            user: oldUser.toUser(),
          });

          const user = await UserDB.addBankAccount(
            userId,
            bankAccount,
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

export default addBank;
