import { IEvent } from "../../interfaces/event";
import TryCatch from "../../utils/TryCatch";
import EventValidation from "../../validation/eventValidation";
import { OnError } from "../types";

type OnSuccess = (params: { event: IEvent }) => void;

const getEvent = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  TryCatch(
    async () => {
      const { event } = await EventValidation.eventExists(rawData);
      onSuccess({ event: event.toClientEvent() });
    },
    (err) => {
      onError(err);
    }
  );

export default getEvent;
