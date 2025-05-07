import { Router } from "express";
import { ServerSocket, ClientSocket } from "../interfaces/sockets";
import PaymentController from "../controllers/paymentController";
import ServerEmitter, { ServerEmitterPaths } from "../services/serverEmitter";
import { PaymentIntentMetaData } from "../services/types/stripeServiceTypes";

export const SocketPaymentRoutes = (
  io: ServerSocket,
  socket: ClientSocket
) => {};

export const ExpressPaymentRoutes = Router();

ExpressPaymentRoutes.get(
  `/keys/init`,
  async (req, res) =>
    await PaymentController.initKeys(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressPaymentRoutes.post(
  "/get",
  async (req, res) =>
    await PaymentController.getPayments(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressPaymentRoutes.post(
  "/get/events",
  async (req, res) =>
    await PaymentController.getPaymentsForEvents(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressPaymentRoutes.post(
  "/get/customer",
  async (req, res) =>
    await PaymentController.getCustomerPayments(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressPaymentRoutes.post(
  "/method/confirm",
  async (req, res) =>
    await PaymentController.confirmPaymentMethod(
      req.body,
      () => res.send({}),
      (err) => res.send({ err })
    )
);

ExpressPaymentRoutes.post(
  "/method/create",
  async (req, res) =>
    await PaymentController.createMethod(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressPaymentRoutes.post(
  "/payout",
  async (req, res) =>
    await PaymentController.createPayout(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);
