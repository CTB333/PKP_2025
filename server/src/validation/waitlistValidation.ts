import { BoolValidation } from "./boolValidation";
import StringValidation from "./stringValidation";

const createWaitlist = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.name))
    throw new Error(`Missing name`);
  if (StringValidation.isEmptyOrNull(data?.email))
    throw new Error(`Missing email`);
  if (StringValidation.isEmptyOrNull(data?.idea))
    throw new Error(`Missing feedback`);
  if (!BoolValidation.isBoolean(data?.sendEmail))
    throw new Error(`Missing send email option`);

  return {
    name: data.name as string,
    email: data.email as string,
    idea: data.idea as string,
    sendEmail: data.sendEmail as boolean,
  };
};

const WaitlistValidation = {
  createWaitlist,
};

export default WaitlistValidation;
