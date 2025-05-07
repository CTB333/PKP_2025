import EventDB from "../../db/eventDb";
import ServiceDB from "../../db/serviceDb";
import { EnlistableStatus } from "../../interfaces/enlistable";
import {
  NotificationAction,
  NotificationType,
} from "../../interfaces/notifications";
import EventServices from "../../services/eventService";
import ServerEmitter from "../../services/serverEmitter";
import ImageUtils from "../../utils/ImageUtils";
import TryCatch from "../../utils/TryCatch";
import ServiceValidation from "../../validation/serviceValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {}) => void;

const editService = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, commit, abort }) =>
      await TryCatch(
        async () => {
          const { uri, uriCrop, categories, desc, title } =
            ServiceValidation.createService(rawData);
          const { serviceId, service: oldService } =
            await ServiceValidation.serviceExists(rawData, session);

          if (uri !== oldService.uri) {
            ImageUtils.removeImageByUri(oldService.uri);
          }

          if (oldService.uriCrop && uriCrop !== oldService.uriCrop) {
            ImageUtils.removeImageByUri(oldService.uri);
          }

          const service = (
            await ServiceDB.editService(
              {
                ...oldService.toService(),
                uri,
                uriCrop,
                categories,
                desc,
                title,
              },
              session
            )
          ).toService();

          let appliedEvents = (
            await EventDB.getAppliedToEvents(serviceId, session)
          )
            // transform into event class
            .map((mongoDoc) => mongoDoc.toEvent())
            // only want events that are still live
            .filter((event) => !EventServices.eventIsOver(event))
            // only want events that the service is apart of and has
            // been accepted into but has not yet paid the last of the events fees
            .filter((event) =>
              event.vendors.find(
                (vendor) =>
                  vendor.serviceId === serviceId &&
                  vendor.status === EnlistableStatus.Accepted &&
                  vendor.paymentId === undefined
              )
            );

          // Return every events instance of the service back to waiting
          appliedEvents = (
            await Promise.all(
              appliedEvents.map(
                async (event) =>
                  await EventDB.updateVendorServiceStatus(
                    event.eventId,
                    serviceId,
                    EnlistableStatus.Waiting,
                    session
                  )
              )
            )
          ).map((mongoDoc) => mongoDoc.toEvent());

          await commit();

          appliedEvents.forEach((event) => {
            ServerEmitter.emitAsyncEventUpdate(event.eventId);
            ServerEmitter.emitUserNotification({
              title: `${service.title} has been updated and is waiting to be re-accepted to your event: ${event.title}`,
              type: NotificationType.Event,
              action: NotificationAction.EventApplication,
              userId: event.organizerId,
              data: {
                serviceId,
                eventId: event.eventId,
              },
            });
          });

          onSuccess({});
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default editService;
