import {StackScreenProps} from '@react-navigation/stack';
import {AppNavigationType, RootStackNavigatorType} from './TypesNavigator';
import {CompositeScreenProps} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';

export type LoginScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'Login',
  'Root'
>;
export type SignUpScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'SignUp',
  'Root'
>;

export type SplashScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'Splash',
  'Root'
>;

export type CreateEventScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'CreateEvent',
  'Root'
>;

export type EventDetailsScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'EventDetails',
  'Root'
>;

export type EventManagerScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'EventManager',
  'Root'
>;

export type ViewServiceApplicantsScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'ViewServiceApplicants',
  'Root'
>;

export type CreateEventApplicationPageScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'CreateEventApplication',
  'Root'
>;

export type CreateServiceScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'CreateService',
  'Root'
>;

export type ServiceDetailsScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'ServiceDetails',
  'Root'
>;

export type AccountInfoScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'AccountInfo',
  'Root'
>;

export type UserProfileScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'UserProfile',
  'Root'
>;

export type ServiceManagerScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'ServiceManager',
  'Root'
>;

export type ViewEventApplicationsScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'ViewEventApplications',
  'Root'
>;

export type CreateReviewScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'CreateReview',
  'Root'
>;

export type ReviewScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'Review',
  'Root'
>;

export type PaymentMethodsPageScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'PaymentMethods',
  'Root'
>;

export type PastPaymentsPageScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'PastPayments',
  'Root'
>;

export type CreatePaymentMethodScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'CreatePaymentMethod',
  'Root'
>;

export type ChangePasswordScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'ChangePassword',
  'Root'
>;

export type PayoutFundsScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'PayoutFunds',
  'Root'
>;

export type PastPayoutsScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'PastPayouts',
  'Root'
>;

export type ViewAllFundsScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'ViewAllFunds',
  'Root'
>;

export type ViewEventFundsScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'ViewEventFunds',
  'Root'
>;

export type PayoutSignUpScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'PayoutSignUp',
  'Root'
>;

export type TOSScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'TOS',
  'Root'
>;

export type CreateFeedbackScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'CreateFeedback',
  'Root'
>;

export type NotificationsScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'Notifications',
  'Root'
>;

export type NotificationScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'Notification',
  'Root'
>;

export type EventServiceManagerScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'EventServiceManager',
  'Root'
>;

export type EventApplicationManagerScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'EventApplicationManager',
  'Root'
>;

export type AppNavigationScreenProps = StackScreenProps<
  RootStackNavigatorType,
  'App',
  'Root'
>;

/* -----  AppScreens ----- */

export type ScheduledScreenProps = CompositeScreenProps<
  BottomTabScreenProps<AppNavigationType, 'Scheduled', 'App'>, // Child
  AppNavigationScreenProps // Parent
>;

export type SearchScreenProps = CompositeScreenProps<
  BottomTabScreenProps<AppNavigationType, 'Search', 'App'>, // Child
  AppNavigationScreenProps // Parent
>;

export type ServicesScreenProps = CompositeScreenProps<
  BottomTabScreenProps<AppNavigationType, 'Services', 'App'>, // Child
  AppNavigationScreenProps // Parent
>;

export type AccountScreenProps = CompositeScreenProps<
  BottomTabScreenProps<AppNavigationType, 'Account', 'App'>, // Child
  AppNavigationScreenProps // Parent
>;
