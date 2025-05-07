import EventDB from "../../db/eventDb";
import { EnlistableStatus } from "../../interfaces/enlistable";
import { IEvent } from "../../interfaces/event";
import {
  NotificationAction,
  NotificationType,
} from "../../interfaces/notifications";
import EventServices from "../../services/eventService";
import ServerEmitter from "../../services/serverEmitter";
import AddressUtils from "../../utils/AddressUtils";
import ImageUtils from "../../utils/ImageUtils";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import EventValidation from "../../validation/eventValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { event: IEvent }) => void;

const editEvent = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, commit, abort }) =>
      await TryCatch(
        async () => {
          const {
            title,
            dates,
            desc,
            address,
            image,
            imageCrop,
            vendorCategories,
            vendorDesc,
          } = EventValidation.editEvent(rawData);
          const { eventId, event: oldEvent } =
            await EventValidation.eventExists(rawData, session);
          const { userId } = UserValidation.userId(rawData);

          if (oldEvent.image !== image) {
            ImageUtils.removeImageByUri(oldEvent.image);
          }

          if (
            oldEvent.imageCrop !== undefined &&
            oldEvent.imageCrop !== imageCrop
          ) {
            ImageUtils.removeImageByUri(oldEvent.imageCrop);
          }

          let vendorsMustBeNotifiedOfChanges = false;
          let inputAndEventDatesEqual =
            EventServices.areInputAndEventDatesTheSame(dates, oldEvent.dates);
          let inputAndEventAddressEqual = AddressUtils.areAddressesTheSame(
            address,
            oldEvent.address
          );

          Log.green(inputAndEventDatesEqual, false);
          Log.green(inputAndEventAddressEqual, false);
          Log.green(`Notifications must be sent to vendors ^`);

          if (!inputAndEventDatesEqual || !inputAndEventAddressEqual)
            vendorsMustBeNotifiedOfChanges = true;

          const event = await EventDB.editEvent(
            eventId,
            {
              title,
              desc,
              dates,
              address,
              image,
              imageCrop,
              vendorCategories,
              vendorDesc,
            },
            session
          );

          await commit();

          ServerEmitter.emitAsyncEventUpdate(eventId);

          if (vendorsMustBeNotifiedOfChanges)
            setTimeout(() => {
              event.vendors.forEach((vendor) => {
                if (vendor.status !== EnlistableStatus.Accepted) return;

                ServerEmitter.emitUserNotification({
                  title: `${event.title} has made some updates that may effect your application. Please review to make sure these updates fit your needs.`,
                  type: NotificationType.Service,
                  action: NotificationAction.EventEdited,
                  userId: vendor.applicantId,
                  data: {
                    eventId,
                    serviceId: vendor.serviceId,
                  },
                });
              });
            }, 250);

          onSuccess({ event: event.toClientEvent() });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default editEvent;
