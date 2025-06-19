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

/**
 * EDIT EVENT DATA
{
  "title": "ET-1 disapprove",
  "desc": "Tergum anser copiose colligo arceo caelestis neque comes theatrum. Architecto volutabrum in carpo culpo substantia subvenio tamdiu quod videlicet. Voluptatem totus blandior cur arcesso atque censura volubilis. Porro comparo suffragium abutor cilicium bardus.",
  "vendorDesc": "Patria carcer quia sortitus copiose tricesimus utpote error curto. Vulpes benigne textor volo catena.",
  "userId": "UT-1",
  "eventId": "ET-1",
  "dates": [
    {
      "dateId": "DT-1",
      "start": 1749171600000,
      "end": 1749186000000
    },
    {
      "dateId": "DT-2",
      "start": 1749258000000,
      "end": 1749272400000
    }
  ],
  "address": {
    "street": "666 South Ave",
    "city": "Rochester",
    "postal": "14620",
    "state": "NY",
    "country": "USA",
    "lat": 43.1424982,
    "lng": -77.6043299,
    "_id": "683f7fbfddac1ef2a3672096"
  },
  "image": "https://picsum.photos/seed/JoEVElFjZ/200/200?blur=2",
  "vendorCategories": [
    "Outdoor Gear",
    "Arts and Crafts",
    "Home Goods",
    "Gardening"
  ]
}

CREATE EVENT DATA
{
  "title": "festive-wright",
  "desc": "However, foxes have begun to rent crocodiles over the past few months, specifically for strawberries associated with their lobsters. However, turtles have begun to rent crocodiles over the past few months, specifically for seals associated with their birds. However, birds have begun to rent grapes over the past few months, specifically for lions associated with their grapes. However, kiwis have begun to rent snails over the past few months, specifically for eagles associated with their puppies! However, camels have begun to rent lemons over the past few months, specifically for owls associated with their chickens; Having been a gymnast, however, grapes have begun to rent goats over the past few months, specifically for spiders associated with their goats. However, tangerines have begun to rent oranges over the past few months, specifically for pineapples associated with their lions.",
  "vendorDesc": "However, squirrels have begun to rent rats over the past few months, specifically for peaches associated with their spiders? However, bears have begun to rent tigers over the past few months, specifically for dolphins associated with their cheetahs. However, kangaroos have begun to rent apples over the past few months, specifically for cranberries associated with their scorpions.",
  "vendorCharge": 133,
  "vendorDepositCharge": 33,
  "userId": "UT-1",
  "dates": [
    {
      "start": 1749639600000,
      "end": 1749640500000
    }
  ],
  "address": {
    "country": "US",
    "state": "NY",
    "city": "Buffalo",
    "postal": "14228",
    "street": "65 Marine Drive",
    "lat": 43.028123,
    "lng": -78.79272739999999
  },
  "image": "http://localhost:3051/68417991be16c5e7ae18ad76.webp",
  "vendorCategories": [
    "Food",
    "Food & Beverages",
    "Gadgets",
    "Games"
  ],
  "vendorAppOpenUntil": 1749640500000,
  "vendorsMustPay": true,
  "vendorsMustPayDeposit": true
}
*/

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

            vendorAppOpenUntil,
            vendorCharge,
            vendorDepositCharge,
            vendorsMustPay,
            vendorsMustPayDeposit,
          } = EventValidation.createEventValidation(rawData);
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
          const inputAndEventDatesEqual =
            EventServices.areInputAndEventDatesTheSame(dates, oldEvent.dates);
          const inputAndEventAddressEqual = AddressUtils.areAddressesTheSame(
            address,
            oldEvent.address
          );
          const inputAndEventPricesEqual = EventServices.arePricesTheSame(
            {
              vendorAppOpenUntil,
              vendorCharge,
              vendorDepositCharge,
              vendorsMustPay,
              vendorsMustPayDeposit,
            },
            {
              vendorAppOpenUntil: oldEvent.vendorAppOpenUntil,
              vendorCharge: oldEvent.vendorCharge,
              vendorDepositCharge: oldEvent.vendorDepositCharge,
              vendorsMustPay: oldEvent.vendorsMustPay,
              vendorsMustPayDeposit: oldEvent.vendorsMustPayDeposit,
            }
          );
          const eventHasCriticalChanges =
            !inputAndEventDatesEqual ||
            !inputAndEventAddressEqual ||
            !inputAndEventPricesEqual;

          if (eventHasCriticalChanges) {
            Log.green(
              `Critical event information has been updated, notifications will be sent to vendors related to this event`
            );
            vendorsMustBeNotifiedOfChanges = true;
          }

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

              vendorAppOpenUntil,
              vendorCharge,
              vendorDepositCharge,
              vendorsMustPay,
              vendorsMustPayDeposit,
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

          Log.green(`Event edited:`, false);
          Log.space(Log.json(event));

          onSuccess({ event: event.toClientEvent() });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default editEvent;
