import { getModelForClass, modelOptions, prop } from "@typegoose/typegoose";
import { IFeedback } from "../interfaces/feedback";

@modelOptions({ schemaOptions: { collection: "Feedback" } })
export class Feedback implements IFeedback {
  @prop({ type: String, required: true, unique: true })
  feedbackId: string;
  @prop({ type: String, required: true })
  userId: string;
  @prop({ type: String, required: true })
  comment: string;
  @prop({ type: Number, required: true })
  createdOn: number;

  constructor(props: IFeedback) {
    this.feedbackId = props.feedbackId;
    this.userId = props.userId;
    this.comment = props.comment;
    this.createdOn = props.createdOn;
  }

  toFeedback() {
    return new Feedback(this);
  }
}

export const FeedbackModel = getModelForClass(Feedback);
