import Stripe from "stripe";
import { PaymentIntentMetaData } from "../../services/types/stripeServiceTypes";
import PaymentDB from "../../db/paymentDb";
import { PaymentStatus, PaymentType } from "../../interfaces/payment";
import ServerEmitter from "../../services/serverEmitter";
import SessionController from "../sessionController";
import EventDB from "../../db/eventDb";
import TryCatch from "../../utils/TryCatch";
import Log from "../../utils/Log";
import StringValidation from "../../validation/stringValidation";
import StripeService from "../../services/stripeService";

const paymentIntentSuccess = async (paymentIntent: Stripe.PaymentIntent) =>
  SessionController(
    async ({ session, abort, commit }) =>
      await TryCatch(
        async () => {
          const metaData = paymentIntent.metadata as PaymentIntentMetaData;

          Log.green(`Payment Intent Success:`, false);
          Log.space(Log.json(paymentIntent));

          await PaymentDB.updatePaymentStatus(
            metaData.paymentId,
            PaymentStatus.Paid,
            session
          );

          if (metaData.type === PaymentType.VendorFee) {
            if (
              StringValidation.isEmptyOrNull(metaData.serviceId) ||
              !metaData.serviceId
            )
              throw new Error(`Payment intent should have a service attatched`); // This will likely change to multiple service ids

            await EventDB.updateVendorFeePayment(
              metaData.eventId,
              metaData.serviceId,
              metaData.paymentId,
              session
            );
          }

          await commit();

          ServerEmitter.emitEventPaymentSuccess(metaData); // Tell user payment completed successfully
        },
        async (err) => {
          const metaData = paymentIntent.metadata as PaymentIntentMetaData;

          await abort();

          ServerEmitter.emitEventPaymentFailed(metaData); // Tell user payment did complete successfully

          setTimeout(() => {
            ServerEmitter.emitRefundPayment(metaData); // Refund payment as charge has completed at this point
          }, 250);
        }
      )
  );

export default paymentIntentSuccess;
