import EventDB from "../../db/eventDb";
import UserDB from "../../db/userDb";
import { IUser } from "../../interfaces/user";
import TryCatch from "../../utils/TryCatch";
import EventValidation from "../../validation/eventValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { user: IUser }) => void;

const removeEvent = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { eventId, event: oldEvent } =
            await EventValidation.eventExists(rawData, session);
          const { userId } = await UserValidation.mustBeAuth(rawData, session);

          if (oldEvent.organizerId !== userId)
            throw new Error(`Must be the event organizer to complete action`);

          await EventDB.removeEvent(eventId); // Unsure if we may want to keep the event in the database and mark it as offline rather than fully deleting the event
          const user = (await UserDB.removeUserEvent(userId, eventId)).toUser();

          onSuccess({ user });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default removeEvent;
