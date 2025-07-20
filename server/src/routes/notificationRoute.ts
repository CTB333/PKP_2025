import Express from "express";
import AddressController from "../controllers/addressController";
import { testFirebaseService } from "../services/firebaseService";
import {Message} from "firebase-admin/messaging";
import { sendOutsideNotificationToSingleDeviceC } from "../controllers/notificationController/sendOutsideNotificationToSingleDevice";

const { initializeApp } = require('firebase-admin/app');


export const ExpressNotificationRouter = Express.Router();

ExpressNotificationRouter.post(`/pushNotification/sendToSingleDevice`, async (req, res) => {
  console.log("Received push notification request:", req.body);

  await sendOutsideNotificationToSingleDeviceC(
    req.body.message,
    (response: any) => {
      console.log("Responding with:", response);
      res.send(response);
    },
    (err: any) => {
      console.log("Error response:", err);
      res.send({ err });
    }
  );
});
ExpressNotificationRouter.get(`/testFirebaseService`, async (req, res) => {
  console.log("Testing Firebase service...");
  const result = await testFirebaseService();
  res.send({ result });
});
