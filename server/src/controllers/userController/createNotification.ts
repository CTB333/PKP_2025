import UserDB from "../../db/userDb";
import { IUser } from "../../interfaces/user";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { user: IUser; notificationId: string }) => void;

const createNotification = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  await TryCatch(
    async () => {
      const { userId, title, action, type, data } =
        UserValidation.emitNotification(rawData);

      const { user, notification } = await UserDB.createNotification(userId, {
        title,
        type,
        action,
        data,
      });

      Log.green(Log.json(notification));

      onSuccess({
        user: user.toUser(),
        notificationId: notification.notificationId,
      });
    },
    async (err) => {
      onError(err);
    }
  );

export default createNotification;
