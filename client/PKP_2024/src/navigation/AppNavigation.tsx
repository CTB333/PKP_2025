import {View, Text} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {AppNavigationType} from './TypesNavigator';
import AccountPage from '../pages/AccountFlow/AccountPage';
import SearchPage from '../pages/SearchPage';
import ServicesPage from '../pages/ServicesFlow/ServicesPage';
import useAuth from '../hooks/api/useAuth';
import {AppNavigationScreenProps} from './TypesScreens';
import AppHeader from '../components/Headers/AppHeader';
import {Icon} from 'react-native-paper';
import CONSTANTS from '../constants/Constants';
import ScheduledPage from '../pages/HomeFlow/ScheduledPage';
import useNotificationCounts from '../hooks/utils/useNotificationCounts';
import useFocusedPage from '../stores/useFocusedPage';
import {PageNames} from './PageNames';
import toString from '../utils/toString';
import useGetUserLocation from '../hooks/utils/useGetUserLocation';

const BottomTabs = createBottomTabNavigator<AppNavigationType>();

const AppNavigation = ({navigation}: AppNavigationScreenProps) => {
  useAuth(() =>
    navigation.reset({
      routes: [{name: 'Login'}],
    }),
  );

  const {
    newEventNotifications,
    newServiceNotifications,
    newAccountNotifications,
  } = useNotificationCounts();

  const setFocused = useFocusedPage(state => state.setFocused);

  const iconSize = CONSTANTS.iconSize * 1.15;
  const focusedIconSize = CONSTANTS.iconSize * 1.75;

  return (
    <BottomTabs.Navigator
      screenOptions={{
        header: props => <AppHeader {...props} />,
      }}
      screenListeners={{
        focus: ev => {
          const pageName = (ev.target ?? `${PageNames.Splash}-Default`).split(
            '-',
          )[0] as string;
          if (pageName === 'App') return;
          setFocused(pageName as PageNames);
        },
      }}
      initialRouteName="Scheduled"
      id="App">
      <BottomTabs.Screen
        options={{
          tabBarLabel: 'Events',
          tabBarBadge:
            newEventNotifications.length > 0
              ? newEventNotifications.length
              : undefined,
          tabBarIcon: ({focused, color}) => (
            <Icon
              color={color}
              source={'seal'}
              size={focused ? focusedIconSize : iconSize}
            />
          ),
        }}
        name="Scheduled"
        component={ScheduledPage}
      />
      <BottomTabs.Screen
        options={{
          tabBarIcon: ({focused, color}) => (
            <Icon
              color={color}
              source={'magnify'}
              size={focused ? focusedIconSize : iconSize}
            />
          ),
        }}
        name="Search"
        component={SearchPage}
      />
      <BottomTabs.Screen
        options={{
          tabBarBadge:
            newServiceNotifications.length > 0
              ? newServiceNotifications.length
              : undefined,
          tabBarIcon: ({focused, color}) => (
            <Icon
              color={color}
              source={'room-service'}
              size={focused ? focusedIconSize : iconSize}
            />
          ),
        }}
        name="Services"
        component={ServicesPage}
      />
      <BottomTabs.Screen
        options={{
          tabBarBadge:
            newAccountNotifications.length > 0
              ? newAccountNotifications.length
              : undefined,
          tabBarIcon: ({focused, color}) => (
            <Icon
              color={color}
              source={'account'}
              size={focused ? focusedIconSize : iconSize}
            />
          ),
        }}
        name="Account"
        component={AccountPage}
      />
    </BottomTabs.Navigator>
  );
};

export default AppNavigation;
