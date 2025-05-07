import Stripe from "stripe";
import StripeService from "../../services/stripeService";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import SessionController from "../sessionController";
import { OnError } from "../types";
import paymentIntentSuccess from "./paymentIntentSuccess";

enum StripeWebhookEventType {
  PaymentSuccess = "payment_intent.succeeded",
  PaymentFailed = "payment_intent.payment_failed",
  PaymentCanceled = "payment_intent.canceled",
}

type OnSuccess = () => void;

const stripeWebhook = (rawData: any, signing: string, onSuccess: OnSuccess) =>
  TryCatch(
    async () => {
      // const signing = req.headers["stripe-signature"] as string; // Sent from router
      onSuccess();

      const stripeEvent = StripeService.constructWebhookEvent(rawData, signing);
      const stripeData = stripeEvent.data.object;

      // Log.log(`Stripe Event recieved: ${stripeEvent.type}`);

      switch (stripeEvent.type) {
        case StripeWebhookEventType.PaymentSuccess:
          // Log.space(Log.json(stripeData));
          await paymentIntentSuccess(stripeData as Stripe.PaymentIntent);
          break;

        case StripeWebhookEventType.PaymentFailed:
        case StripeWebhookEventType.PaymentCanceled:
          Log.red(`Payment Intent Failed or Canceled`);
          break;

        default:
          break;
      }
    },
    async (err) => {
      Log.red(`Stripe Webhook Error`, false);
      Log.yellow(err);
      onSuccess();
    }
  );

export default stripeWebhook;
