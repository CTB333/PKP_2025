import EventDB from "../../db/eventDb";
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

type OnSuccess = (params: { event: IEvent }) => void;

const updateVendorStatus = (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, commit, abort }) =>
      await TryCatch(
        async () => {
          const {
            eventId,
            status,
            event: oldEvent,
          } = await EventValidation.updateServiceStatus(rawData, session);
          const { serviceId, service } = await ServiceValidation.serviceExists(
            rawData,
            session
          );
          const { userId } = UserValidation.userId(rawData);

          if (oldEvent.organizerId !== userId)
            throw new Error(`Must be event organizer to complete action`);

          const event = (
            await EventDB.updateVendorServiceStatus(
              eventId,
              serviceId,
              status,
              session
            )
          ).toClientEvent();

          await commit();

          ServerEmitter.emitAsyncEventUpdate(eventId); // Update event

          if (status === EnlistableStatus.Accepted)
            setTimeout(() => {
              // Send notification to service
              ServerEmitter.emitUserNotification({
                title: `${service.title} accepted into ${event.title}, to secure your spot don't forget to pay the remainder of their fee.`,
                type: NotificationType.Service,
                action: NotificationAction.ServiceEventManagement,
                userId: service.organizerId,
                data: {
                  eventId,
                  serviceId,
                },
              });
            }, 250);

          onSuccess({ event });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default updateVendorStatus;
