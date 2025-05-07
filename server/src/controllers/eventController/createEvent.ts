import EventDB from "../../db/eventDb";
import UserDB from "../../db/userDb";
import { IEvent } from "../../interfaces/event";
import { IUser } from "../../interfaces/user";
import TryCatch from "../../utils/TryCatch";
import UniqueId from "../../utils/UniqueId";
import EventValidation from "../../validation/eventValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { event: IEvent; user: IUser }) => void;

const createEvent = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const {
            title,
            desc,
            dates,
            image,
            imageCrop,
            address,
            vendorDesc,
            vendorCategories,
            vendorAppOpenUntil,
            vendorCharge,
            vendorDepositCharge,
            vendorsMustPay,
            vendorsMustPayDeposit,
          } = EventValidation.createEventValidation(rawData);
          const { userId } = await UserValidation.mustBeAuth(rawData, session);

          const eventModel: IEvent = {
            eventId: UniqueId(),
            dates: dates.map((d) => ({
              start: d.start,
              end: d.end,
              dateId: d?.dateId ?? UniqueId(),
            })),
            desc,
            title,
            organizerId: userId,
            image,
            imageCrop,
            address,

            vendors: [],
            vendorDesc,
            vendorCategories,
            vendorAppOpenUntil,
            vendorCharge: vendorsMustPay ? vendorCharge : 0,
            vendorDepositCharge: vendorsMustPayDeposit
              ? vendorDepositCharge
              : 0,
            vendorsMustPay,
            vendorsMustPayDeposit,

            lastUpdated: new Date().getTime(),
          };

          const event = (
            await EventDB.createEvent(eventModel, session)
          ).toClientEvent();
          const user = (
            await UserDB.organizeEvent(event.eventId, userId, session)
          ).toUser();

          onSuccess({ event, user });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default createEvent;
