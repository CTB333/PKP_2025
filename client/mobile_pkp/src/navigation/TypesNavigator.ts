import {NavigatorScreenParams} from '@react-navigation/native';
import {ReviewType} from '../interfaces/review';
import {NotificationType} from '../interfaces/notifications';
import {UseDateRangeProps} from '../hooks/utils/useDateRange';
import {UserProfileTabs} from '../pages/UserFlow/UserProfile';

export type RootStackNavigatorType = {
  Login: undefined;
  SignUp: undefined;
  App: NavigatorScreenParams<AppNavigationType>;
  Splash: undefined;

  CreateEvent: undefined | {eventId: string};
  EventManager: {eventId: string};
  EventApplicationManager: {eventId: string};
  EventServiceManager: {eventId: string; serviceId: string};
  EventDetails: {eventId: string};
  ViewServiceApplicants: {eventId: string; enlistedOnly?: boolean};

  CreateEventApplication: {eventId: string; prevApplicant?: boolean};
  CreateService: undefined | {serviceId: string};
  ServiceDetails: {serviceId: string; eventId?: string; isAcceptable?: boolean};
  ServiceManager: {serviceId: string};
  ViewEventApplications: UseDateRangeProps & {serviceId: string};

  AccountInfo: undefined;
  PaymentMethods: undefined;
  CreatePaymentMethod: undefined;
  PastPayments: undefined;
  ChangePassword: undefined;
  PayoutFunds: undefined;
  PastPayouts: undefined;
  ViewAllFunds: undefined;
  ViewEventFunds: {eventId: string};
  PayoutSignUp?: {fromNotification: boolean};
  TOS: undefined;
  CreateFeedback: undefined;

  UserProfile: {userId: string; activeTab?: UserProfileTabs};

  CreateReview: {
    type: ReviewType;
    subjectId: string;
    eventId?: string;
    serviceId?: string;
  };
  Review: {
    reviewId: string;
    title: string;
  };

  Notifications: {
    type: NotificationType;
  };
  Notification: {notificationId: string; type: NotificationType};
};

export type AppNavigationType = {
  Scheduled: undefined;
  Search: undefined;
  Services: undefined;
  Account: undefined;
};
