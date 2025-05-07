import React from 'react';
import {
  INotification,
  NotificationAction,
  NotificationType,
} from '../../interfaces/notifications';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import useSocket from '../utils/useSocket';
import {useUserStore} from '../../stores/useUserStore';
import useLoadingError from '../utils/useLoadingError';
import useErrorSnack from '../snackbar/useErrorSnack';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useFetch from '../utils/useFetch';
import {IUser} from '../../interfaces/user';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackNavigatorType} from '../../navigation/TypesNavigator';
import {StackActions} from '@react-navigation/native';
import toString from '../../utils/toString';
import UniqueId from '../../utils/uniqueId';
import {useModalState} from '../utils/useModalState';
import useIsOpen from '../utils/useIsOpen';
import useViewNotifications from '../api/useViewNotifications';
import {minutesAhead} from '../../utils/dates';

type UseNotificationsPageProps = {
  type: NotificationType;
  navigation: StackNavigationProp<
    RootStackNavigatorType,
    'Notifications',
    'Root'
  >;
};

const useNotificationsPage = ({
  type,
  navigation,
}: UseNotificationsPageProps) => {
  const today = new Date().getTime();
  const {user, setUser} = useUserStore();

  const allNotifications = user.notifications;

  const {isOpen: seenNotifsOpen, toggle: toggleSeenNotifs} = useIsOpen(false);

  const {
    viewNotifications: _viewNotifications,
    error,
    clear,
  } = useViewNotifications();
  useErrorSnackBar({error, clear});

  const mapping = allNotifications
    .filter(notif => notif.type === type)
    .reverse();

  const unseenNotifications = mapping.filter(notif => {
    const maxViewedAt = minutesAhead(
      1,
      new Date(notif.viewedAt ?? new Date()),
    ).getTime();
    const recentlyViewed = maxViewedAt > today;

    return !notif.viewed || recentlyViewed;
  });
  const seenNotifications = mapping.filter(notif => {
    const maxViewedAt = minutesAhead(
      1,
      new Date(notif.viewedAt ?? new Date()),
    ).getTime();
    const recentlyViewed = maxViewedAt > today;

    return notif.viewed && !recentlyViewed;
  });

  useTimeoutEffect(
    () => {
      viewNotifications();
    },
    [user.userId, type],
    250,
  );

  const viewNotifications = async () => {
    await _viewNotifications(
      user.notifications
        .filter(
          notif =>
            // Must match type of page and not be allready be viewed
            notif.type === type &&
            !notif.viewed &&
            // Modal must be shown in event-service manager to view notification
            notif.action !== NotificationAction.EventEdited,
        )
        .map(notif => notif.notificationId),
    );
  };

  return {
    today,
    unseenNotifications,
    seenNotifications,

    seenNotifsOpen,
    toggleSeenNotifs,
  };
};

export default useNotificationsPage;
