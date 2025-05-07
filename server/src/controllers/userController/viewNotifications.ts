import UserDB from "../../db/userDb";
import { NotificationAction } from "../../interfaces/notifications";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";
import { OnUserSuccess } from "./types";

const viewNotifications = (
  rawData: any,
  onSuccess: OnUserSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const {
            userId,
            user: oldUser,
            notificationIds,
          } = await UserValidation.viewNotifications(rawData);

          const payoutSignUpNotification = oldUser.notifications.find(
            (notif) => notif.action === NotificationAction.PayoutSignUp
          );

          const user = await UserDB.viewNotifications(
            userId,
            notificationIds.filter(
              (notifId) => notifId !== payoutSignUpNotification?.notificationId
            ),
            session
          );

          onSuccess({ user });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default viewNotifications;
