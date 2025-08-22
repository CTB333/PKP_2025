export type IWaitlist = {
  waitlistId: string;
  name: string;
  email: string;
  showOrganizerForm: boolean;
  showVendorForm: boolean;
  vendorQuestions: IWaitlistQuestion[];
  organizerQuestions: IWaitlistQuestion[];
  sendEmail: boolean;
};

export type IWaitlistQuestion = {
  question: string;
  answer: string;
};
