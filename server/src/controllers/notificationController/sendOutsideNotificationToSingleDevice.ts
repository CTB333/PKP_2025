/**
 * @deprecated 
 */

import { Message } from "firebase-admin/messaging";
import { OnError } from "../types";
import { sendOutsideNotificationToSingleDevice } from "../../services/firebaseService";
// import { sendOutsideNotificationToSingleDevice } from "../../services/firebaseService";

type OnSuccess = (params: { response: string }) => void; // Firebase returns a string message ID

export const sendOutsideNotificationToSingleDeviceC = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) => {
  try {
    const response = await sendOutsideNotificationToSingleDevice(rawData);
    console.log("Successfully sent message:", response);
    onSuccess({ response });
  } catch (error: any) {
    console.error("Error sending message:", error);
    onError(error);
  }
};
