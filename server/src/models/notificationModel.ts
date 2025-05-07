import { prop } from "@typegoose/typegoose";
import {
  INotification,
  INotificationData,
  NotificationAction,
  NotificationType,
} from "../interfaces/notifications";

export class NotificationData implements INotificationData {
  @prop({ type: String })
  eventId?: string | undefined;
  @prop({ type: String })
  reviewId?: string | undefined;
  @prop({ type: String })
  serviceId?: string | undefined;
  @prop({ type: String })
  userId?: string | undefined;

  constructor(props: INotificationData) {
    this.eventId = props.eventId;
    this.reviewId = props.reviewId;
    this.serviceId = props.serviceId;
    this.userId = props.userId;
  }
}

export class Notification implements INotification {
  @prop({ type: String, required: true })
  notificationId: string;
  @prop({ type: String, required: true })
  type: NotificationType;
  @prop({ type: String, required: true })
  action: NotificationAction;
  @prop({ type: String, required: true })
  title: string;
  @prop({ type: Boolean, required: true })
  viewed: boolean;
  @prop({ type: Number, required: true })
  createdOn: number;
  @prop({ type: Number, required: false })
  viewedAt?: number;
  @prop({ type: NotificationData, _id: false })
  data?: INotificationData | undefined;

  constructor(props: INotification) {
    this.notificationId = props.notificationId;
    this.type = props.type;
    this.action = props.action;
    this.title = props.title;
    this.viewed = props.viewed;
    this.createdOn = props.createdOn;
    this.viewedAt = props.viewedAt;
    this.data = props.data ? new NotificationData(props.data) : undefined;
  }
}
