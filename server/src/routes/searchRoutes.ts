import { Router } from "express";
import { ServerSocket, ClientSocket } from "../interfaces/sockets";
import SearchController from "../controllers/searchController";

export const SocketSearchRoutes = (
  io: ServerSocket,
  socket: ClientSocket
) => {};

export const ExpressSearchRoutes = Router();

ExpressSearchRoutes.post(
  "/",
  async (req, res) =>
    await SearchController.search(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);
