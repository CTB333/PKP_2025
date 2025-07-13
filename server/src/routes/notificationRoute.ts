import Express from "express";
import AddressController from "../controllers/addressController";
import { testFirebaseService } from "../services/firebaseService";
import { sendOutsideNotificationToSingleDeviceC } from "../controllers/notificationController/sendOutsideNotificationToSingleDevice";

const { initializeApp } = require('firebase-admin/app');


export const ExpressNotificationRouter = Express.Router();

ExpressNotificationRouter.post(`/pushNotification/sendToSingleDevice`, async (req, res) => {
    const response =  await sendOutsideNotificationToSingleDeviceC(
              req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
});