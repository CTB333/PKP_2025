import { Message } from "firebase-admin/messaging";
import { OnError } from "../types";
import { sendOutsideNotificationToSingleDevice } from "../../services/firebaseService";
// import { sendOutsideNotificationToSingleDevice } from "../../services/firebaseService";

type OnSuccess = (params: { message: Message;}) => void;

export const sendOutsideNotificationToSingleDeviceC = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) => {
  try {
    const response = await sendOutsideNotificationToSingleDevice(rawData);
    console.log("Successfully sent message:", response);
    onSuccess({ message: rawData }); // or send response if needed
  } catch (error: any) {
    console.error("Error sending message:", error);
    onError(error);
  }
};
