import {
  getModelForClass,
  modelOptions,
  prop,
  PropType,
} from "@typegoose/typegoose";
import { IWaitlist, IWaitlistQuestion } from "../interfaces/waitlist";

export class WaitlistQuestion implements IWaitlistQuestion {
  @prop({ type: String })
  question: string;
  @prop({ type: String })
  answer: string;

  constructor(props: IWaitlistQuestion) {
    this.question = props.question;
    this.answer = props.answer;
  }

  toWaitlistQuestion() {
    return new WaitlistQuestion(this);
  }
}

@modelOptions({
  schemaOptions: {
    collection: "Waitlist",
  },
})
export class Waitlist implements IWaitlist {
  @prop({ type: String, required: true })
  waitlistId: string;
  @prop({ type: String, required: true })
  name: string;
  @prop({ type: String, required: true })
  email: string;
  @prop({ type: Boolean, required: true })
  sendEmail: boolean;
  @prop({ type: Boolean, required: true })
  showOrganizerForm: boolean;
  @prop({ type: Boolean, required: true })
  showVendorForm: boolean;
  @prop(
    { type: () => [WaitlistQuestion], default: [], required: true, _id: false },
    PropType.ARRAY
  )
  vendorQuestions: IWaitlistQuestion[];
  @prop(
    { type: () => [WaitlistQuestion], default: [], required: true, _id: false },
    PropType.ARRAY
  )
  organizerQuestions: IWaitlistQuestion[];

  constructor(props: IWaitlist) {
    this.waitlistId = props.waitlistId;
    this.name = props.name;
    this.email = props.email;
    this.sendEmail = props.sendEmail;
    this.showOrganizerForm = props.showOrganizerForm;
    this.showVendorForm = props.showVendorForm;
    this.vendorQuestions = props.vendorQuestions;
    this.organizerQuestions = props.organizerQuestions;
  }

  toWaitlist() {
    return new Waitlist(this);
  }
}

export const WaitlistModel = getModelForClass(Waitlist);
