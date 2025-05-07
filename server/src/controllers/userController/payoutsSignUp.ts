import UserDB from "../../db/userDb";
import { NotificationAction } from "../../interfaces/notifications";
import { IUser } from "../../interfaces/user";
import StripeService from "../../services/stripeService";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { user: IUser }) => void;

const payoutsSignUp = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { taxId, buisnessType, structure, companyName, companyUrl } =
            UserValidation.payoutsSignUp(rawData);
          const { accountNumber, routingNumber } =
            UserValidation.addBank(rawData);
          const { ip } = UserValidation.ipAddress(rawData);
          const { user: oldUser, userId } = await UserValidation.mustBeAuth(
            rawData,
            session
          );
          const payoutSignUpNotification = oldUser.notifications.find(
            (notif) => notif.action === NotificationAction.PayoutSignUp
          );

          const connectId = await StripeService.createConnectUser(
            oldUser.toUser(),
            {
              buisnessType,
              taxId,
              ip,
              structure,
              companyName,
              companyUrl,
            }
          );

          const bankAccount = await StripeService.createBankAccount({
            routingNumber,
            accountNumber,
            connectId,
            user: oldUser.toUser(),
          });

          let user = await UserDB.createPayoutInfo(
            userId,
            {
              taxId,
              connectId,
              bankAccount,
              buisnessType,
              structure,
              companyName,
              companyUrl,
            },
            session
          );

          if (payoutSignUpNotification)
            user = await UserDB.viewNotifications(
              userId,
              [payoutSignUpNotification.notificationId],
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

export default payoutsSignUp;
