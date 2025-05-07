import { Router } from "express";
import { ClientSocket, ServerSocket } from "../interfaces/sockets";
import ServerEmitter, { ServerEmitterPaths } from "../services/serverEmitter";
import { PaymentIntentMetaData } from "../services/types/stripeServiceTypes";
import EventController from "../controllers/eventController";

export const SocketEventRoutes = (io: ServerSocket, socket: ClientSocket) => {};

export const ExpressEventRoutes = Router();

ExpressEventRoutes.get(
  "/:eventId",
  async (req, res) =>
    await EventController.getEvent(
      req.params,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  "/get",
  async (req, res) =>
    await EventController.getEvents(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  "/create",
  async (req, res) =>
    await EventController.createEvent(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  "/edit",
  async (req, res) =>
    await EventController.editEvent(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  "/deposit/get",
  async (req, res) =>
    await EventController.getDeposit(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  "/deposit/init",
  async (req, res) =>
    await EventController.initDeposit(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  "/vendor/create",
  async (req, res) =>
    await EventController.createVendor(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  "/vendor/payment/init",
  async (req, res) =>
    await EventController.initVendorPayment(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  "/vendor/payment/get",
  async (req, res) =>
    await EventController.getVendorFee(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  "/vendor/update/status",
  async (req, res) =>
    await EventController.updateVendorStatus(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  "/vendor/remove",
  async (req, res) =>
    await EventController.removeVendor(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressEventRoutes.post(
  `/remove`,
  async (req, res) =>
    await EventController.removeEvent(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);
