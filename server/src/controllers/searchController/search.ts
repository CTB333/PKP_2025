import EventDB from "../../db/eventDb";
import ServiceDB from "../../db/serviceDb";
import UserDB from "../../db/userDb";
import { IEvent } from "../../interfaces/event";
import { IService } from "../../interfaces/service";
import { IUser } from "../../interfaces/user";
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
          const { query } = SearchValidation.searchAll(rawData);

          const users = (await UserDB.search(query, session)).map((v) =>
            v.toUser()
          );

          const events = (await EventDB.search(query, session)).map((v) =>
            v.toEvent()
          );

          const services = (await ServiceDB.search(query, session)).map((v) =>
            v.toService()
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
