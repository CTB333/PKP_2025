import {
  getMessaging,
  Message,
  MulticastMessage,
} from "firebase-admin/messaging";
import { initializeFirebase, sendPushNotificationtoMultipleDevices, sendPushNotificationtoSingleDevice } from "../../services/firebaseService";

type OnSuccess = (params: { response: any }) => void;
type OnError = (err: any) => void;

export const sendNotificationController = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) => {
  try {
    if (Array.isArray(rawData.tokens)) {
      const message: MulticastMessage = {
        notification: rawData.notification,
        tokens: rawData.tokens,
      };
      const response = await sendPushNotificationtoMultipleDevices(message);
      return onSuccess({ response });
    } else if (rawData.token) {
      const message: Message = {
        notification: rawData.notification,
        token: rawData.token,
      };
      const response = await sendPushNotificationtoSingleDevice(message);
      return onSuccess({ response });
    } else {
      throw new Error("Invalid payload: must include 'token' or 'tokens'");
    }
  } catch (error) {
    onError(error);
  }
};
