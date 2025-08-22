import { IWaitlistQuestion } from "../interfaces/waitlist";
import { BoolValidation } from "./boolValidation";
import StringValidation from "./stringValidation";

const createWaitlist = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.waitlist?.name))
    throw new Error(`Missing name`);
  if (StringValidation.isEmptyOrNull(data?.waitlist?.email))
    throw new Error(`Missing email`);
  if (!BoolValidation.isBoolean(data?.waitlist?.sendEmail))
    throw new Error(`Missing send email option`);
  if (
    !BoolValidation.isBoolean(data?.waitlist?.showOrganizerForm) ||
    !BoolValidation.isBoolean(data?.waitlist?.showVendorForm)
  )
    throw new Error(`Missing user's area of experience`);
  if (
    !Array.isArray(data?.waitlist?.vendorQuestions) ||
    !Array.isArray(data?.waitlist?.organizerQuestions)
  )
    throw new Error(`Invalid questions format`);

  for (let question of []
    .concat(data.waitlist.vendorQuestions)
    .concat(data.waitlist.organizerQuestions) as IWaitlistQuestion[]) {
    if (
      question.answer === null ||
      question.answer === undefined ||
      question.question === null ||
      question.question === undefined
    )
      throw new Error(`Invalid question format`);
  }

  return {
    waitlistId: data?.waitlist?.waitlistId as string | undefined,
    name: data.waitlist.name as string,
    email: data.waitlist.email as string,
    sendEmail: data.waitlist.sendEmail as boolean,
    showOrganizerForm: data.waitlist.showOrganizerForm as boolean,
    showVendorForm: data.waitlist.showVendorForm as boolean,
    vendorQuestions: data.waitlist.vendorQuestions as IWaitlistQuestion[],
    organizerQuestions: data.waitlist.organizerQuestions as IWaitlistQuestion[],
  };
};

const WaitlistValidation = {
  createWaitlist,
};

export default WaitlistValidation;
