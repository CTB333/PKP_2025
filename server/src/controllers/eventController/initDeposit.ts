import PaymentDB from "../../db/paymentDb";
import { PaymentType } from "../../interfaces/payment";
import StripeService from "../../services/stripeService";
import TryCatch from "../../utils/TryCatch";
import EventValidation from "../../validation/eventValidation";
import ServiceValidation from "../../validation/serviceValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {
  paymentId: string;
  clientSecret: string;
  ephemeralKey: string;
}) => void;

const initDeposit = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const {
            event,
            eventId,
            organizer,
            user,
            userId,
            paymentMethodId,
            billingDetails,
          } = await EventValidation.initPayment(rawData, session);

          const { paymentId, paymentIntentId, clientSecret } =
            await PaymentDB.createPayment(
              {
                price: event.vendorDepositCharge,
                buyerId: user.userId,
                customerId: user.paymentInfo.customerId,
                sellerId: event.organizerId,
                connectId: organizer.payoutInfo!.connectId, // Has been validated to exist in EventValidation
                paymentMethodId, // Only when using an existing card will this be used
                paymentType: PaymentType.VendorDeposit,
                eventId,
              },
              session
            );

          await StripeService.updatePaymentIntent(paymentIntentId, {
            cardHolderName: billingDetails?.name, // Only when using a new card will this be used
            shipping: billingDetails?.address, // Only when using a new card will this be used
          });

          const ephemeralKey = await StripeService.createEphemeralKey(
            user.paymentInfo.customerId
          );

          onSuccess({
            paymentId,
            clientSecret,
            ephemeralKey,
          });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default initDeposit;
