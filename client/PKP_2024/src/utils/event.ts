import {IEvent} from '../interfaces/event';

export const isEventOver = (event: IEvent) => {
  let today = new Date();

  for (let date of event.dates) {
    let end = new Date(date.end);
    if (end.getTime() > today.getTime()) return false;
  }

  return true;
};

export const areApplicationsClosed = (event: IEvent) => {
  let today = new Date();

  const vendorEndDate = new Date(event.vendorAppOpenUntil);

  return today.getTime() > vendorEndDate.getTime();
};
