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

const initVendorPayment = (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const {
            paymentMethodId,
            organizer,
            user,
            userId,
            event,
            eventId,
            billingDetails,
          } = await EventValidation.initPayment(rawData);
          const { serviceId } = ServiceValidation.serviceId(rawData);

          const { paymentId, paymentIntentId, clientSecret } =
            await PaymentDB.createPayment(
              {
                price: event.vendorCharge,
                buyerId: user.userId,
                customerId: user.paymentInfo.customerId,
                sellerId: event.organizerId,
                connectId: organizer.payoutInfo!.connectId, // Has been validated to exist in EventValidation
                paymentMethodId, // Only when using an existing card will this be used
                paymentType: PaymentType.VendorFee,
                eventId,
                serviceId,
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
            clientSecret,
            ephemeralKey,
            paymentId,
          });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default initVendorPayment;
