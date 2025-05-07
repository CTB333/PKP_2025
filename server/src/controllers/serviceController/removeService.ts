import EventDB from "../../db/eventDb";
import PaymentDB from "../../db/paymentDb";
import ServiceDB from "../../db/serviceDb";
import UserDB from "../../db/userDb";
import { IService } from "../../interfaces/service";
import { IUser } from "../../interfaces/user";
import EventServices from "../../services/eventService";
import ServerEmitter from "../../services/serverEmitter";
import TryCatch from "../../utils/TryCatch";
import ServiceValidation from "../../validation/serviceValidation";
import PaymentController from "../paymentController";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { user: IUser; service: IService }) => void;

const removeService = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, commit, abort }) =>
      await TryCatch(
        async () => {
          const { userId, serviceId } = await ServiceValidation.removeService(
            rawData,
            session
          );

          const events = await EventDB.findAllByService(serviceId, session);
          const updatedEvents = [];

          // Refunds only when payment is attatched to the singular service to be removed,
          // if the payment is shared by any other service no refund is given
          // or if the event is over do not refund
          for await (let event of events) {
            if (EventServices.eventIsOver(event)) continue;

            const removingService = event.vendors.find(
              (vendor) => vendor.serviceId === serviceId
            );

            if (!removingService) continue;

            if (removingService.paymentId) {
              await PaymentDB.refundById(removingService.paymentId, session);
            }

            if (removingService.depositId) {
              const sharedDepositServices = event.vendors.filter(
                (vendor) => vendor.depositId === removingService.depositId
              );
              if (sharedDepositServices.length === 1)
                // The removing service is the only one left with a deposit so refund this payment
                await PaymentDB.refundById(removingService.depositId, session);
            }

            // Vendor is only removed from events that are still active
            await EventDB.removeVendor(event.eventId, serviceId, session);
            updatedEvents.push(event.eventId);
          }

          // TODO do not delete service, mark as active/inactive,
          // do not remove from user
          const user = (
            await UserDB.removeUserService(userId, serviceId, session)
          ).toUser();
          const service = (
            await ServiceDB.removeService(serviceId, userId, session)
          ).toService();

          await commit();

          // Update event organizers that are currently viewing their event
          // Server emitter must be called after session has been committed
          for (let eventId of updatedEvents) {
            setTimeout(() => {
              ServerEmitter.emitAsyncEventUpdate(eventId);
            }, 250);
          }

          onSuccess({ user, service });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default removeService;
