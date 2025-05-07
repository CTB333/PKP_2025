import { Router } from "express";
import { ClientSocket, ServerSocket } from "../interfaces/sockets";
import UserController from "../controllers/userController";
import ServerEmitter, { ServerEmitterPaths } from "../services/serverEmitter";
import { EmitUserNotificationParams } from "../services/types/serverEmitterTypes";

export const SocketUserRoutes = (io: ServerSocket, socket: ClientSocket) => {};

export const ExpressUserRoutes = Router();

ExpressUserRoutes.get(
  `/:userId`,
  async (req, res) =>
    await UserController.getUser(
      req.params,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressUserRoutes.post(
  `/get`,
  async (req, res) =>
    await UserController.getUsers(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressUserRoutes.post(
  `/signup`,
  async (req, res) =>
    await UserController.signUpUser(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressUserRoutes.post(
  `/payouts/signup`,
  async (req, res) =>
    await UserController.payoutsSignUp(
      { ...req.body, ip: req.ip },
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressUserRoutes.post(
  `/login`,
  async (req, res) =>
    await UserController.login(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressUserRoutes.post(
  `/info`,
  async (req, res) =>
    await UserController.updateUserInfo(
      { ...req.body, ip: req.ip },
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressUserRoutes.post(
  `/payment/add`,
  async (req, res) =>
    await UserController.addPaymentMethod(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);
ExpressUserRoutes.post(
  `/payment/default`,
  async (req, res) =>
    await UserController.setDefaultPaymentMethod(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);
ExpressUserRoutes.post(
  `/payment/delete`,
  async (req, res) =>
    await UserController.deletePaymentMethod(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressUserRoutes.post(
  `/notifications/view`,
  async (req, res) =>
    await UserController.viewNotifications(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressUserRoutes.post(
  `/password/valid`,
  async (req, res) =>
    await UserController.validPassword(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressUserRoutes.post(
  `/password/update`,
  async (req, res) =>
    await UserController.updatePassword(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);
