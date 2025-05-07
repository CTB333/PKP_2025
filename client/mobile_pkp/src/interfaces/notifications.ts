export enum NotificationType {
  Event = 'Event',
  Service = 'Service',
  Review = 'Review',
  User = 'User',
}

export enum NotificationAction {
  EventApplication = 'EventApplication',
  EventManagement = 'EventManagement',
  EventEdited = 'EventEdited',

  ServiceEventManagement = 'ServiceEventManagement',

  PayoutSignUp = 'PayoutSignUp',
}

export type INotification = {
  notificationId: string;
  type: NotificationType;
  action: NotificationAction;
  title: string;
  viewed: boolean;
  createdOn: number;
  viewedAt?: number;
  data?: INotificationData;
};

export type INotificationData = {
  eventId?: string;
  serviceId?: string;
  userId?: string;
  reviewId?: string;
};
