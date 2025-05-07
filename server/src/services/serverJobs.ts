import Scheduler from "node-schedule";
import Log from "../utils/Log";
import EventDB from "../db/eventDb";
import { EnlistableStatus } from "../interfaces/enlistable";
import TryCatch from "../utils/TryCatch";
import ServiceDB from "../db/serviceDb";
import {
  NotificationAction,
  NotificationType,
} from "../interfaces/notifications";
import ServerEmitter from "./serverEmitter";
import PaymentDB from "../db/paymentDb";
import { EmitUserNotificationParams } from "./types/serverEmitterTypes";

export default class ServerJob {
  static Minute = 1000 * 60;
  static Hour = this.Minute * 60;
  static Day = this.Hour * 24;

  constructor() {
    this.runAllJobs();
  }

  runAllJobs() {
    this.runRefundUnAcceptedVendors();
    this.runEventFeeIncentives();
  }

  runRefundUnAcceptedVendors() {
    Scheduler.scheduleJob(
      // `0 */15 * * * *`, // Runs every 15 minutes
      `0 */1 * * * *`, // Runs every minute - TESTING ONLY
      // `*/30 * * * * *`, // Runs every 30 seconds - TESTING ONLY
      () =>
        TryCatch(
          async () => {
            // Find events where the event has ended within the last two days
            // then find applicants for each event where they meet the following conditions:
            // 1. Applicant has one or more services apart of the event and all services have
            //    a status that is not accepted and have paid a deposit
            // 2. Applicant has one or more services accepted into the event and none of them
            //    have paid the final payment to be fully accepted into the event
            //
            // Programatically we want the unique deposit ids that do not intersect between
            // services that are accepted that also have been fully paid to attend the event
            // and all other services
            //
            // This does not remove vendors from the event only updates the payments made for events.
            // Refunds will only be made on deposits

            Log.blue(
              `[server-job]: Attempting to refund events that ended in the last two days`,
              false
            );

            let events = await EventDB.getEventsThatEndedWithin(2);

            if (events.length === 0) {
              Log.blue(`[server-job]: No events found`);
              return;
            }

            let paymentsToBeRefunded: string[] = [];

            for (let event of events) {
              const appliedUsers = [
                ...new Set(event.vendors.map((vendor) => vendor.applicantId)),
              ];

              for (let vendorId of appliedUsers) {
                const services = event.vendors.filter(
                  (vendor) => vendor.applicantId === vendorId
                ); // All vendor services

                const acceptedServices = services.filter(
                  (vendor) => vendor.status === EnlistableStatus.Accepted
                );
                const nonAcceptedServices = services.filter(
                  (vendor) => vendor.status !== EnlistableStatus.Accepted
                );

                const acceptedAndFullyPaidDepositIds = [
                  ...new Set(
                    acceptedServices
                      .filter((vendor) => vendor.depositId && vendor.paymentId)
                      .map((vendor) => vendor.depositId) as string[]
                  ),
                ];
                const acceptedAndNotFullyPaidDepositIds = acceptedServices
                  .filter((vendor) => vendor.depositId && !vendor.paymentId)
                  .map((vendor) => vendor.depositId) as string[];

                const nonAcceptedDepositIds = nonAcceptedServices
                  .map((vendor) => vendor.depositId)
                  .filter((depositId) => depositId) as string[];

                // Combine all deposit ids from the services that have NOT been accepted as well as
                // from the services that have been accepted AND have NOT paid the full event fee
                // and ensure there are no duplicate ids
                const potentiallyRefundableDeposits = [
                  ...new Set(
                    acceptedAndNotFullyPaidDepositIds.concat(
                      nonAcceptedDepositIds
                    )
                  ),
                ];

                // Compare to ensure that any deposit id found in an accepted AND fully paid
                // service is not included in the ids that will be refunded
                paymentsToBeRefunded = paymentsToBeRefunded.concat(
                  potentiallyRefundableDeposits.filter(
                    (depositId) =>
                      !acceptedAndFullyPaidDepositIds.includes(depositId)
                  )
                );
              }
            }

            for await (let paymentId of paymentsToBeRefunded) {
              await TryCatch(
                async () => {
                  const payment = await PaymentDB.findByIdError(paymentId);
                  if (payment.refundId) return;
                  await PaymentDB.refundById(paymentId);
                  Log.log(`[server-job]: Refunded: ${paymentId}`);
                },
                (err) => {
                  Log.red(`Refunding payment failed: ${paymentId}`, false);
                }
              );
            }

            events = await EventDB.getApplicationEndedLastWeekEvents();

            Log.blue(`[server-job]: Finished`);
          },
          (err) => {
            Log.red(`Service Job (Unaccepted Vendors) Error:`, false);
            Log.yellow(err);
          }
        )
    );
  }

  runEventFeeIncentives() {
    const serverJobMessage = `[server-job]: Sending incentifve notification on ${new Date().toLocaleString()}`;
    const sendIncentives = () =>
      TryCatch(
        async () => {
          // Get events that are active and have accepted vendors that have NOT paid the full event fee
          let events = (await EventDB.findActiveEvents()).filter(
            (event) =>
              event.vendorsMustPay &&
              event.vendors.filter(
                (enlistable) =>
                  enlistable.status === EnlistableStatus.Accepted &&
                  !enlistable.paymentId
              ).length > 0
          );

          for await (let event of events) {
            // Get the service of vendors that have not paid the event fee for each event
            const vendors = event.vendors.filter(
              (enlistable) =>
                enlistable.status === EnlistableStatus.Accepted &&
                !enlistable.paymentId
            );
            const services = await ServiceDB.findByIds(
              vendors.map((vendor) => vendor.serviceId)
            );

            for (let service of services) {
              const rawData: EmitUserNotificationParams = {
                userId: service.organizerId,
                title: `Don't forget to secure your service's spot by paying the remainder of ${event.title}'s fee.`,
                type: NotificationType.Service,
                action: NotificationAction.ServiceEventManagement,
                data: { serviceId: service.serviceId, eventId: event.eventId },
              };

              ServerEmitter.emitUserNotification(rawData);
            }
          }
        },
        () => {}
      );

    // Runs at 7am every day
    Scheduler.scheduleJob(`0 0 7 * * *`, () => {
      Log.blue(serverJobMessage);
      sendIncentives();
    });

    // Runs at and 7pm every day
    Scheduler.scheduleJob(`0 0 18 * * *`, () => {
      Log.blue(serverJobMessage);
      sendIncentives();
    });
  }
}
