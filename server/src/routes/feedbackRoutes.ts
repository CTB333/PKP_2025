import { Router } from "express";
import FeedbackController from "../controllers/feedbackController";

export const ExpressFeedbackRoutes = Router();

ExpressFeedbackRoutes.get("/:feedbackId", async (req, res) =>
  FeedbackController.getFeedbackById(
    req.params,
    (response) => res.send(response),
    (err) => res.send({ err })
  )
);

ExpressFeedbackRoutes.get("/all", async (req, res) =>
  FeedbackController.getAll(
    {},
    (response) => res.send(response),
    (err) => res.send({ err })
  )
);

ExpressFeedbackRoutes.post("/create", async (req, res) =>
  FeedbackController.createFeedback(
    req.body,
    (response) => res.send(response),
    (err) => res.send({ err })
  )
);
