import Log from "../../../utils/Log";
import { logDate } from "./logDate";

export enum AmPm {
  Am = "Am",
  Pm = "Pm",
}

export const dateWithTime = (
  date: Date,
  hour: number,
  amPm: AmPm = AmPm.Pm
) => {
  let offestHour = 0;

  if (amPm === AmPm.Pm) {
    offestHour += 12;
  }

  const newDate = new Date(date);
  newDate.setHours(hour + offestHour, 0, 0, 0);

  // Log.log(`Setting ${logDate(date)} to ${logDate(newDate)}`);

  return newDate;
};
