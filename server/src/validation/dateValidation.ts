import { ICreateDate } from "../interfaces/dates";
import NumberValidation from "./numberValidation";
import StringValidation from "./stringValidation";

const createDate = (data: any): ICreateDate => {
  if (!NumberValidation.isNumber(data?.start))
    throw new Error(`Date missing start time`);

  if (!NumberValidation.isNumber(data?.end))
    throw new Error(`Date missing end time`);

  if (data?.dateId && StringValidation.isEmptyOrNull(data?.dateId))
    throw new Error(`Date missing Id`);

  return {
    start: data.start as number,
    end: data?.end as number,
    dateId: data?.dateId as string | undefined,
  };
};

const DateValidation = {
  createDate,
};

export default DateValidation;
