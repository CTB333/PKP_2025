import moment from "moment";
import Log from "../../../utils/Log";
import { logDate } from "./logDate";

export const addSubDate = (
  date: Date,
  adjustBy: number,
  unit: moment.DurationInputArg2
) => {
  let momentDate = moment(date);

  if (adjustBy > 0) {
    momentDate = momentDate.add(adjustBy, unit);
  } else {
    momentDate = momentDate.subtract(Math.abs(adjustBy), unit);
  }

  // Log.log(`Updated ${logDate(date)} to ${logDate(momentDate)}`);
  // Log.space(`Adjusted by ${adjustBy} ${unit}`);

  return momentDate.toDate();
};
