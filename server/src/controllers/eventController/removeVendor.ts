import EventDB from "../../db/eventDb";
import PaymentDB from "../../db/paymentDb";
import ServiceDB from "../../db/serviceDb";
import { EnlistableStatus } from "../../interfaces/enlistable";
import { IEvent } from "../../interfaces/event";
import {
  NotificationAction,
  NotificationType,
} from "../../interfaces/notifications";
import ServerEmitter from "../../services/serverEmitter";
import TryCatch from "../../utils/TryCatch";
import EventValidation from "../../validation/eventValidation";
import ServiceValidation from "../../validation/serviceValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { event: IEvent; refunded: boolean }) => void;

const removeVendor = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, commit, abort }) =>
      await TryCatch(
        async () => {
          const { eventId, event: oldEvent } =
            await EventValidation.eventExists(rawData, session);
          const { serviceId } = ServiceValidation.serviceId(rawData);
          const { userId } = UserValidation.userId(rawData);

          const enlistable = oldEvent.vendors.find(
            (enlistable) => enlistable.serviceId === serviceId
          );

          if (!enlistable || enlistable.applicantId !== userId)
            throw new Error(`Must be service organizer to complete action`);

          const otherUserServices = oldEvent.vendors.filter(
            (vendor) =>
              vendor.applicantId === userId && vendor.serviceId !== serviceId
          );
          let refunded = false;

          // refund only if this is the last service from the organizer that is on the event
          if (
            otherUserServices.length === 0 &&
            (oldEvent.vendorsMustPay || oldEvent.vendorsMustPayDeposit)
          ) {
            if (enlistable.depositId)
              await PaymentDB.refundById(enlistable.depositId);
            if (enlistable.paymentId)
              await PaymentDB.refundById(enlistable.paymentId);

            if (enlistable.depositId || enlistable.paymentId) refunded = true;
          }

          const event = (
            await EventDB.removeVendor(eventId, serviceId, session)
          ).toClientEvent();
          const service = await ServiceDB.removeEventFromService(
            serviceId,
            eventId,
            session
          );

          await commit();

          ServerEmitter.emitAsyncEventUpdate(eventId);

          if (enlistable.status === EnlistableStatus.Accepted)
            setTimeout(() => {
              ServerEmitter.emitUserNotification({
                title: `${service.title} has left your event: ${event.title}`,
                type: NotificationType.Event,
                action: NotificationAction.EventManagement,
                userId: event.organizerId,
                data: {
                  eventId,
                },
              });
            }, 250);

          onSuccess({ event, refunded });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default removeVendor;
