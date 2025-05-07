import React, {useCallback, useEffect} from 'react';
import {useUserStore} from '../../stores/useUserStore';
import toString from '../../utils/toString';
import {NotificationType} from '../../interfaces/notifications';

const useNotificationCounts = () => {
  const user = useUserStore(state => state.user);

  const allNotifications = user.notifications;

  const allEventNotifications = allNotifications.filter(
    notif => notif.type === NotificationType.Event,
  );
  const newEventNotifications = allEventNotifications.filter(
    notif => !notif.viewed,
  );

  const allServiceNotifications = allNotifications.filter(
    notif => notif.type === NotificationType.Service,
  );
  const newServiceNotifications = allServiceNotifications.filter(
    notif => !notif.viewed,
  );

  const allAccountNotifications = allNotifications.filter(
    notif => notif.type === NotificationType.User,
  );
  const newAccountNotifications = allAccountNotifications.filter(
    notif => !notif.viewed,
  );

  return {
    allEventNotifications,
    newEventNotifications,

    allServiceNotifications,
    newServiceNotifications,

    allAccountNotifications,
    newAccountNotifications,
  };
};

export default useNotificationCounts;
