import { Router } from "express";
import { ClientSocket, ServerSocket } from "../interfaces/sockets";
import ServiceController from "../controllers/serviceController";

export const SocketServiceRoutes = (
  io: ServerSocket,
  socket: ClientSocket
) => {};

export const ExpressServiceRoutes = Router();

ExpressServiceRoutes.get(
  "/:serviceId",
  async (req, res) =>
    await ServiceController.getService(
      req.params,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressServiceRoutes.post(
  "/get",
  async (req, res) =>
    await ServiceController.getServices(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressServiceRoutes.post(
  "/create",
  async (req, res) =>
    await ServiceController.createService(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressServiceRoutes.post(
  "/edit",
  async (req, res) =>
    await ServiceController.editService(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressServiceRoutes.post(
  `/remove`,
  async (req, res) =>
    await ServiceController.removeService(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);
