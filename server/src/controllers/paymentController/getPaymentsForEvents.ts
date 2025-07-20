import EventDB from "../../db/eventDb";
import PaymentDB from "../../db/paymentDb";
import { EnlistableStatus } from "../../interfaces/enlistable";
import { IPayment } from "../../interfaces/payment";
import { Payment } from "../../models/paymentModel";
import EventServices from "../../services/eventService";
import StripeService from "../../services/stripeService";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import EventValidation from "../../validation/eventValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {
  availablePayments: IPayment[];
  pendingPayments: IPayment[];
  collectedPayments: IPayment[];
  available: number;
  pending: number;
}) => void;

const getPaymentsForEvents = (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const eventIds = EventValidation.eventIds(rawData);
          const { user: oldUser } = await UserValidation.mustBePayoutAuth(
            rawData,
            session
          );

          let payments: Payment[] = [];
          let completedEventIds: string[] = [];

          for (let eventId of eventIds) {
            // let eventPayments = (
            //   await PaymentDB.findPaymentsByEvent(eventId, session)
            // ).map((payment) => payment.toPayment());
            const event = await EventDB.findByIdError(eventId, session);
            const fullyPaidVendors = event.vendors.filter(
              (vendor) =>
                vendor.status === EnlistableStatus.Accepted
                  ? event.vendorsMustPay
                    ? vendor.paymentId
                      ? true // Vendor was accepted and paid entrance fee
                      : false // Vendor was accepted but did not pay entrance
                    : true // No need for payment to be attatched to vendor
                  : false // Vendor was not accepted into event
            );
            const fullyPaidVendorPaymentIds = [
              ...new Set(
                fullyPaidVendors
                  .flatMap((vendor) => [vendor.paymentId, vendor.depositId])
                  .filter((paymentId) => paymentId) as string[]
              ),
            ];
            const eventPayments = await Promise.all(
              fullyPaidVendorPaymentIds.map(
                async (paymentId) =>
                  await PaymentDB.findByIdError(paymentId, session)
              )
            );

            if (EventServices.eventIsOver(event))
              completedEventIds.push(eventId);

            payments = payments.concat(eventPayments);
          }

          const balances = await StripeService.getBalance(
            oldUser.payoutInfo!.connectId
          );

          const availablePayments = payments.filter((payment) =>
            !payment.collected &&
            payment.eventId &&
            completedEventIds.includes(payment.eventId)
              ? true
              : false
          ); // Payments from events that have ended
          const pendingPayments = payments.filter((payment) =>
            !payment.collected &&
            payment.eventId &&
            !completedEventIds.includes(payment.eventId)
              ? true
              : false
          ); // Payments from events that have NOT ended
          const collectedPayments = payments.filter(
            (payment) => payment.collected
          );

          const availablePaymentsAmount = availablePayments
            .map((payment) => payment.price)
            .reduce((total, prev) => (total += prev), 0);
          const pendingPaymentsAmount = pendingPayments
            .map((payment) => payment.price)
            .reduce((total, prev) => (total += prev), 0);

          const totalBalance = balances.available + balances.pending;
          const totalPayments = availablePayments
            .concat(pendingPayments)
            .map((payment) => payment.price)
            .reduce((total, prev) => (total += prev), 0);

          // Only use stripes available balance if our calculation is incorrect
          // and somehow became higher than stripes available balance (HIGHLEY Unlikely)
          const available =
            availablePaymentsAmount > balances.available
              ? balances.available
              : availablePaymentsAmount;

          // Only use stripes pending balance if our calculation
          // is less than stripes pending balance
          const pending =
            pendingPaymentsAmount < balances.pending
              ? balances.pending
              : pendingPaymentsAmount;

          Log.purple(`Available to Payout - Waiting to Payout`, false);
          Log.space(`${available} - ${pending.toFixed(2)}`);

          Log.purple(`Stripe Available - Calculated Available`, false);
          Log.log(`${balances.available} - ${availablePaymentsAmount}`);

          if (totalBalance !== totalPayments) {
            Log.red(
              `Proccessing Balance and Calculated balance incongruent`,
              false
            );
            Log.red(
              `Proccessing: ${totalBalance} vs Calculated: ${totalPayments}`,
              false
            );
            Log.yellow(Log.json(balances));
          }

          onSuccess({
            availablePayments,
            pendingPayments,
            collectedPayments,
            available: parseFloat(available.toFixed(2)),
            pending: parseFloat(pending.toFixed(2)),
          });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getPaymentsForEvents;
