import {
  ALL_NOTIFICATION_ACTIONS,
  INotificationData,
  NotificationAction,
  NotificationType,
} from "../interfaces/notifications";
import StringValidation from "./stringValidation";

const notificationType = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.notificationType))
    throw new Error(`Missing notification type`);

  const notificationType = data.notificationType as string;

  if (
    notificationType !== NotificationType.Event &&
    notificationType !== NotificationType.Service &&
    notificationType !== NotificationType.Review
  )
    throw new Error(`Incorrect notification type`);

  return notificationType;
};

const type = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.type))
    throw new Error(`Missing notification type`);

  const type = data.type as string;

  if (
    type !== NotificationType.Service &&
    type !== NotificationType.Event &&
    type !== NotificationType.Review
  )
    throw new Error(`Incorrect notification type`);

  return type;
};

const action = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.action))
    throw new Error(`Missing notification action`);

  const action = data.action as string;

  if (!ALL_NOTIFICATION_ACTIONS.includes(action))
    throw new Error(`Incorrect notification action`);

  return action as NotificationAction;
};

const data = (rawData: any): INotificationData | undefined => {
  if (!rawData.data) return undefined;

  const eventId = rawData?.data?.eventId as string | undefined;
  const serviceId = rawData?.data?.serviceId as string | undefined;
  const reviewId = rawData?.data?.reviewId as string | undefined;
  const userId = rawData?.data?.userId as string | undefined;

  return {
    eventId,
    serviceId,
    reviewId,
    userId,
  };
};

const NotificationValidation = {
  notificationType,
  data,
  type,
  action,
};

export default NotificationValidation;
