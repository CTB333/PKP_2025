import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {RootStackNavigatorType} from './TypesNavigator';
import AppNavigation from './AppNavigation';
import SplashPage from '../pages/SplashPage';
import {useTheme} from 'react-native-paper';
import AppHeader from '../components/Headers/AppHeader';
import CreateService from '../pages/ServicesFlow/CreateService';
import CreateEventApplicationPage from '../pages/EventDetailsFlow/CreateEventApplicationPage';
import {useAssetStore} from '../stores/useAssetStore';
import AccountInfoPage from '../pages/AccountFlow/AccountInfoPage';
import CreatePaymentMethodPage from '../pages/AccountFlow/CreatePaymentMethodPage';
import PaymentMethodsPage from '../pages/AccountFlow/PaymentMethodsPage';
import CreateEvent from '../pages/HomeFlow/CreateEvent';
import EventDetailsPage from '../pages/EventDetailsFlow/EventDetailsPage';
import LoginPage from '../pages/AuthFlow/LoginPage';
import SignUpPage from '../pages/AuthFlow/SignUpPage';
import EventManagerPage from '../pages/EventManagement/EventManagerPage';
import ServiceDetailsPage from '../pages/ServiceDetailsFlow/ServiceDetailsPage';
import ServiceManager from '../pages/ServiceManagement/ServiceManager';
import CreateReview from '../pages/UserFlow/CreateReview';
import ReviewPage from '../pages/UserFlow/ReviewPage';
import UserProfile from '../pages/UserFlow/UserProfile';
import ViewServiceApplicants from '../pages/EventManagement/ViewServiceApplicants';
import ViewEventApplications from '../pages/ServiceManagement/ViewEventApplications';
import useServerEvent from '../hooks/api/useServerEvent';
import NotificationsPage from '../pages/NotificationsFlow/NotificationsPage';
import EventServiceManagerPage from '../pages/EventManagement/EventServiceManagerPage';
import EventApplicationManagerPage from '../pages/EventManagement/EventApplicationManagerPage';
import ChangePasswordPage from '../pages/AccountFlow/ChangePasswordPage';
import PayoutFundsPage from '../pages/AccountFlow/PayoutFundsPage';
import PayoutSignUpPage from '../pages/AccountFlow/PayoutSignUpPage';
import ViewAllFundsPage from '../pages/AccountFlow/ViewAllFundsPage';
import ViewEventFundsPage from '../pages/AccountFlow/ViewEventFundsPage';
import PastPayoutsPage from '../pages/AccountFlow/PastPayoutsPage';
import PastPaymentsPage from '../pages/AccountFlow/PastPaymentsPage';
import toString from '../utils/toString';
import useFocusedPage from '../stores/useFocusedPage';
import {PageNames} from './PageNames';
import NotificationPage from '../pages/NotificationsFlow/NotificationPage';
import TOSPage from '../pages/AccountFlow/TOSPage';
import useGetUserLocation from '../hooks/utils/useGetUserLocation';
import CreateFeedbackPage from '../pages/AccountFlow/CreateFeedbackPage';
import {CreateEventProvider} from '../context/pages/CreateEventProvider';

const {Navigator, Screen} = createStackNavigator<RootStackNavigatorType>();

const RootNavigation = () => {
  const theme = useTheme();

  const {clearAsset} = useAssetStore();
  const setFocused = useFocusedPage(state => state.setFocused);

  useServerEvent();

  return (
    <Navigator
      screenOptions={{
        header: props => <AppHeader {...props} />,
        gestureEnabled: false,
      }}
      // id="Root"
      initialRouteName="Splash"
      screenListeners={{
        focus: ev => {
          const pageName = (ev.target ?? `${PageNames.Splash}-Default`).split(
            '-',
          )[0] as string;
          if (pageName === 'App') return;
          setFocused(pageName as PageNames);
        },
        blur: () => {
          clearAsset();
        },
      }}>
      <Screen
        name="Splash"
        options={{headerShown: false}}
        component={SplashPage}
      />
      <Screen
        name="Login"
        options={{
          headerTitle: 'Pokopala',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: theme.fonts.displaySmall.fontSize,
          },
        }}
        component={LoginPage}
      />
      <Screen
        name="SignUp"
        options={{
          headerTitle: 'Pokopala',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: theme.fonts.displaySmall.fontSize,
          },
        }}
        component={SignUpPage}
      />
      <Screen
        name="App"
        options={{headerShown: false}}
        component={AppNavigation}
      />
      <Screen name="CreateEvent" component={CreateEventProvider} />
      <Screen name="EventDetails" component={EventDetailsPage} />
      <Screen name="EventManager" component={EventManagerPage} />
      <Screen
        name="EventApplicationManager"
        component={EventApplicationManagerPage}
      />
      <Screen name="EventServiceManager" component={EventServiceManagerPage} />
      <Screen name="ViewServiceApplicants" component={ViewServiceApplicants} />

      <Screen name="CreateService" component={CreateService} />
      <Screen
        name="CreateEventApplication"
        component={CreateEventApplicationPage}
      />
      <Screen name="ServiceDetails" component={ServiceDetailsPage} />
      <Screen name="ServiceManager" component={ServiceManager} />
      <Screen name="ViewEventApplications" component={ViewEventApplications} />

      <Screen name="AccountInfo" component={AccountInfoPage} />
      <Screen name="PaymentMethods" component={PaymentMethodsPage} />
      <Screen name="CreatePaymentMethod" component={CreatePaymentMethodPage} />
      <Screen name="PastPayments" component={PastPaymentsPage} />
      <Screen name="ChangePassword" component={ChangePasswordPage} />
      <Screen name="PayoutFunds" component={PayoutFundsPage} />
      <Screen name="PastPayouts" component={PastPayoutsPage} />
      <Screen name="ViewAllFunds" component={ViewAllFundsPage} />
      <Screen name="ViewEventFunds" component={ViewEventFundsPage} />
      <Screen name="PayoutSignUp" component={PayoutSignUpPage} />
      <Screen name="TOS" component={TOSPage} />
      <Screen name="CreateFeedback" component={CreateFeedbackPage} />

      <Screen name="UserProfile" component={UserProfile} />

      <Screen name="CreateReview" component={CreateReview} />
      <Screen name="Review" component={ReviewPage} />

      <Screen name="Notifications" component={NotificationsPage} />
      <Screen name="Notification" component={NotificationPage} />
    </Navigator>
  );
};

export default RootNavigation;

const styles = StyleSheet.create({});
