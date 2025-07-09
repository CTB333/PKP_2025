import Express from "express";
import AddressController from "../controllers/addressController";
import { testFirebaseService } from "../services/firebaseService";

const { initializeApp } = require('firebase-admin/app');


export const ExpressNotificationRouter = Express.Router();

ExpressNotificationRouter.post(`/testNotification`, async (req, res) => {
    const response =  await testFirebaseService();
    res.send(response);
});