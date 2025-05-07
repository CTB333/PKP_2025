import { Router } from "express";
import { raw } from "body-parser";
import WebhookController from "../controllers/webhookController";

const WebHookRoutes = Router();

WebHookRoutes.post("/stripe", raw({ type: "application/json" }), (req, res) =>
  WebhookController.stripeWebhook(
    req.body,
    req.headers["stripe-signature"] as string,
    () => res.send()
  )
);

export default WebHookRoutes;
