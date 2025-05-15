import moment from "moment";

export const logDate = (
  inputDate: moment.Moment | Date,
  includeTime: boolean = true
) => {
  const dateString = moment(inputDate).toDate().toLocaleDateString();
  const timeString = moment(inputDate).toDate().toLocaleTimeString();

  return includeTime ? `${dateString} ${timeString}` : dateString;
};
