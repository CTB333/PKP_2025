import React, {PropsWithChildren} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {AppNavigationType} from './TypesNavigator';
import AccountPage from '../pages/AccountFlow/AccountPage';
import SearchPage from '../pages/SearchPage';
import ServicesPage from '../pages/ServicesFlow/ServicesPage';
import useAuth from '../hooks/api/useAuth';
import {AppNavigationScreenProps} from './TypesScreens';
import AppHeader from '../components/Headers/AppHeader';
import {Icon, Text, useTheme} from 'react-native-paper';
import CONSTANTS from '../constants/Constants';
import ScheduledPage from '../pages/HomeFlow/ScheduledPage';
import useNotificationCounts from '../hooks/utils/useNotificationCounts';
import useFocusedPage from '../stores/useFocusedPage';
import {PageNames} from './PageNames';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import STYLES, {ScreenHeight} from '../styles';
import {View} from 'react-native';
import {DeviceUtils} from '../utils/deviceUtils';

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

  const {bottom} = useSafeAreaInsets();
  const theme = useTheme();

  const setFocused = useFocusedPage(state => state.setFocused);

  const iconSize = CONSTANTS.icons.size.small;
  // * 1.15;
  const focusedIconSize = CONSTANTS.icons.size.normalActive;
  // * 1.75;

  return (
    <BottomTabs.Navigator
      screenOptions={{
        header: props => <AppHeader {...props} />,

        tabBarLabelPosition: 'below-icon',
        tabBarStyle: {
          minHeight: ScreenHeight * 0.085,
        },

        tabBarIconStyle: {
          width: '100%',
          minHeight: '60%',
        },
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
      initialRouteName="Scheduled">
      <BottomTabs.Screen
        options={{
          tabBarBadge:
            newEventNotifications.length > 0
              ? newEventNotifications.length
              : undefined,
          tabBarLabel: props => <TabBarLabel {...props}>Events</TabBarLabel>,
          tabBarIcon: props => <TabBarIcon {...props} name="seal" />,
        }}
        name="Scheduled"
        component={ScheduledPage}
      />
      <BottomTabs.Screen
        options={{
          tabBarLabel: TabBarLabel,
          tabBarIcon: props => <TabBarIcon {...props} name="magnify" />,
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
          tabBarLabel: TabBarLabel,
          tabBarIcon: props => <TabBarIcon {...props} name="room-service" />,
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
          tabBarLabel: TabBarLabel,
          tabBarIcon: props => <TabBarIcon {...props} name="account" />,
        }}
        name="Account"
        component={AccountPage}
      />
    </BottomTabs.Navigator>
  );
};

type TabBarLabelProps = {
  focused: boolean;
  color: string;
};

const TabBarLabel = ({
  focused,
  children,
  color,
}: PropsWithChildren<TabBarLabelProps>) => (
  <Text
    variant={focused ? 'labelLarge' : 'labelSmall'}
    style={[focused ? STYLES.bold : undefined, {color}]}>
    {children}
  </Text>
);

type TabBarIconProps = {
  focused: boolean;
  color: string;
  name: string;
};

const TabBarIcon = ({focused, color, name}: TabBarIconProps) => {
  const iconSize = CONSTANTS.icons.size.small;
  //   DeviceUtils.selectAndroidFirst(
  //   CONSTANTS.icons.size.small,
  //   CONSTANTS.icons.size.normal,
  // );
  const focusedIconSize = CONSTANTS.icons.size.normalActive;
  return (
    <View style={[]}>
      <Icon
        color={color}
        source={name}
        size={focused ? focusedIconSize : iconSize}
      />
    </View>
  );
};

export default AppNavigation;
