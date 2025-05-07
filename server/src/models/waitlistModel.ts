import { getModelForClass, modelOptions, prop } from "@typegoose/typegoose";
import { IWaitlist } from "../interfaces/waitlist";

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
  @prop({ type: String, required: true })
  idea: string;
  @prop({ type: Boolean, required: true })
  sendEmail: boolean;

  constructor(props: IWaitlist) {
    this.waitlistId = props.waitlistId;
    this.name = props.name;
    this.email = props.email;
    this.idea = props.idea;
    this.sendEmail = props.sendEmail;
  }

  toWaitlist() {
    return new Waitlist(this);
  }
}

export const WaitlistModel = getModelForClass(Waitlist);
