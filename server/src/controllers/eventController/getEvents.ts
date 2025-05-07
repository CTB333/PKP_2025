import EventDB from "../../db/eventDb";
import { IEvent } from "../../interfaces/event";
import { MongoDoc } from "../../interfaces/mongo";
import { Event } from "../../models/eventModel";
import DistanceUtils from "../../utils/DistanceUtils";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import EventValidation from "../../validation/eventValidation";
import { OnError } from "../types";

type OnSuccess = (params: { events: IEvent[] }) => void;

const getEvents = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  TryCatch(
    async () => {
      const { all, eventIds, location } =
        EventValidation.getEventValidation(rawData);

      let events = (await EventDB.findAll())
        .map((ev) => ev.toClientEvent())
        .filter((ev) => (all ? true : eventIds.includes(ev.eventId)));

      if (location) {
        events = events.filter((event) => {
          const distanceInMiles = DistanceUtils.calculateHaversineDistance(
            location,
            event.address
          );
          Log.purple(
            `Event is within ${distanceInMiles} vs ${
              location.radius + 6
            } miles: ${distanceInMiles <= location.radius + 6}`,
            false
          );
          Log.purple(event.title);
          return distanceInMiles <= location.radius + 6;
        });
      }

      onSuccess({ events });
    },
    (err) => {
      onError(err);
    }
  );

export default getEvents;
