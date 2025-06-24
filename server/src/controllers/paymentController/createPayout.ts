import PaymentDB from "../../db/paymentDb";
import UserDB from "../../db/userDb";
import { IPayment, PaymentStatus } from "../../interfaces/payment";
import { IUser } from "../../interfaces/user";
import StripeService from "../../services/stripeService";
import TryCatch from "../../utils/TryCatch";
import PaymentValidation from "../../validation/paymentValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { user: IUser }) => void;

const createPayout = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const paymentIds = PaymentValidation.paymentIds(rawData);
          const { user: oldUser, userId } =
            await UserValidation.mustBePayoutAuth(rawData, session);

          let payoutAmount = 0;
          for (let paymentId of paymentIds) {
            const payment = (
              await PaymentDB.findByIdError(paymentId, session)
            ).toPayment();

            if (payment.status !== PaymentStatus.Paid)
              throw new Error(`Funds not yet available`);
            if (payment.collected) throw new Error(`Funds allready collected`);

            payoutAmount += payment.price;
          }

          const payoutId = await StripeService.createPayout({
            connectId: oldUser.payoutInfo!.connectId,
            payoutAmount,
          });

          // TODO: Wait for the stripe payout created/succeded event
          // to update the user's document and mark payments as collected

          // Here
          for (let paymentId of paymentIds) {
            await PaymentDB.paymentCollected(paymentId, payoutId, session);
          }

          const user = await UserDB.addPayout(
            userId,
            {
              amount: payoutAmount,
              payoutId,
              bankAccount: oldUser.bankAccount,
              createdOn: new Date().getTime(),
              userId,
              paymentIds,
            },
            session
          );
          // To Here

          onSuccess({ user: user.toUser() });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default createPayout;
