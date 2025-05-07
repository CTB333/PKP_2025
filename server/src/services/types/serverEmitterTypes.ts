import {
  INotificationData,
  NotificationAction,
  NotificationType,
} from "../../interfaces/notifications";

export type EmitUserNotificationParams = {
  userId: string;
  title: string;
  type: NotificationType;
  action: NotificationAction;
  data?: INotificationData;
};
