import { Router } from "express";
import { ServerSocket, ClientSocket } from "../interfaces/sockets";
import ReviewController from "../controllers/reviewController";

export const SocketReviewRoutes = (
  io: ServerSocket,
  socket: ClientSocket
) => {};

export const ExpressReviewRoutes = Router();

ExpressReviewRoutes.get(
  "/:reviewId",
  async (req, res) =>
    await ReviewController.getReview(
      req.params,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressReviewRoutes.post(
  "/get",
  async (req, res) =>
    await ReviewController.getReviews(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

ExpressReviewRoutes.post(
  "/create",
  async (req, res) =>
    await ReviewController.createReview(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);
