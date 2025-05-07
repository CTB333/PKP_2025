import { prop } from "@typegoose/typegoose";
import { IEventDate } from "../interfaces/dates";

export class EventDate implements IEventDate {
  @prop({ type: String, required: true })
  dateId: string;
  @prop({ type: Number, required: true })
  start: number;
  @prop({ type: Number, required: true })
  end: number;

  constructor(props: IEventDate) {
    this.dateId = props.dateId;
    this.start = props.start;
    this.end = props.end;
  }

  toDate() {
    return new EventDate(this);
  }
}
