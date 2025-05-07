import { Router } from "express";
import WaitlistController from "../controllers/waitlistController";

const ExpressWaitlistRoutes = Router();

ExpressWaitlistRoutes.post(
  `/create`,
  async (req, res) =>
    await WaitlistController.createWaitlist(
      req.body,
      (response) => res.send(response),
      (err) => res.send({ err })
    )
);

export default ExpressWaitlistRoutes;
