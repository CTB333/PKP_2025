import { ICreateDate, IEventDate } from "../interfaces/dates";
import { IEvent } from "../interfaces/event";
import Log from "../utils/Log";

const eventIsOver = (event: IEvent) => {
  const today = new Date().getTime();
  for (let date of event.dates) {
    if (date.end > today) return false;
  }
  return true;
};

const areInputAndEventDatesTheSame = (
  inputDates: ICreateDate[],
  eventDates: IEventDate[]
) => {
  if (inputDates.length !== eventDates.length) return false;

  for (let date of inputDates) {
    let eventDate = eventDates.find(
      (eventDate) => eventDate.dateId === date.dateId
    );

    if (!eventDate) return false; // Should never be hit

    if (date.end !== eventDate.end) return false;
    if (date.start !== eventDate.start) return false;
  }

  return true;
};

const EventServices = {
  eventIsOver,
  areInputAndEventDatesTheSame,
};

export default EventServices;
