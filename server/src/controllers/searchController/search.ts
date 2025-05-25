import EventDB from "../../db/eventDb";
import ServiceDB from "../../db/serviceDb";
import UserDB from "../../db/userDb";
import { IEvent } from "../../interfaces/event";
import { IService } from "../../interfaces/service";
import { IUser } from "../../interfaces/user";
import ListUtils from "../../utils/ListUtils";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import SearchValidation from "../../validation/searchValidation";
import SessionController from "../sessionController";

type OnSuccess = (params: {
  users: IUser[];
  events: IEvent[];
  services: IService[];
  mostRecent?: number;
}) => void;

type OnError = (err?: string, mostRecent?: number) => void;

const search = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { query: dirtyQuery } = SearchValidation.searchAll(rawData);

          // const query = dirtyQuery;
          const query = dirtyQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

          const users = (await UserDB.search(query, session)).map((v) =>
            v.toUser()
          );

          const allEventIds = users.flatMap((user) => user.events);
          const allServiceIds = users.flatMap((user) => user.services);

          const searchEvents = await EventDB.search(query, session);
          const userEvents = await EventDB.findByIdList(allEventIds, session);
          const events = ListUtils.removeDuplicates(
            searchEvents.concat(userEvents).map((v) => v.toEvent()),
            "eventId"
          );

          const searchServices = await ServiceDB.search(query, session);
          const userServices = await ServiceDB.findByIdList(
            allServiceIds,
            session
          );
          const services = ListUtils.removeDuplicates(
            searchServices.concat(userServices).map((v) => v.toService()),
            "serviceId"
          );

          onSuccess({
            users,
            events,
            services,
            mostRecent: rawData?.mostRecent,
          });
        },
        async (err) => {
          onError(err, rawData?.mostRecent);
          await abort();
        }
      )
  );

export default search;
