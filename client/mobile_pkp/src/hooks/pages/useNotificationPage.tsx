import React, {useCallback, useEffect} from 'react';
import {useUserStore} from '../../stores/useUserStore';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import toString from '../../utils/toString';
import {NotificationScreenProps} from '../../navigation/TypesScreens';
import {
  INotification,
  NotificationAction,
} from '../../interfaces/notifications';

type UseNotificationPageProps = {
  notificationId: string;
  navigation: NotificationScreenProps['navigation'];
};

const useNotificationPage = ({
  notificationId,
  navigation,
}: UseNotificationPageProps) => {
  const user = useUserStore(state => state.user);

  const notification = useUserStore(state => state.user).notifications.find(
    notif => notif.notificationId === notificationId,
  );

  useTimeoutEffect(
    () => {
      if (!notification) navigation.goBack();
    },
    [toString(notification)],
    500,
  );

  const buttonText = useCallback(
    (notif?: INotification) => {
      if (!notif) return undefined;

      const {action, data} = notif;

      if (
        action === NotificationAction.PayoutSignUp &&
        !user.payoutInfo.isValid
      ) {
        return `Register for payouts`;
      }

      if (!data) return undefined;

      if (
        action === NotificationAction.ServiceEventManagement &&
        data.eventId &&
        data.serviceId
      )
        return `To Event Service Manager`;

      if (
        action === NotificationAction.EventManagement &&
        data.eventId &&
        data.userId
      )
        return `To Event Manager`;

      if (
        action === NotificationAction.EventApplication &&
        data.eventId &&
        data.serviceId
      )
        return `To Applicant Service`;

      return undefined;
    },
    [toString(user)],
  );

  const onPress = (notif?: INotification) => () => {
    if (!notif) return;

    const {action, data} = notif;

    if (
      action === NotificationAction.PayoutSignUp &&
      !user.payoutInfo.isValid
    ) {
      navigation.navigate(`PayoutSignUp`, {fromNotification: true});
      return;
    }

    if (!data) return;

    if (
      action === NotificationAction.ServiceEventManagement &&
      data.eventId &&
      data.serviceId
    )
      navigation.navigate(`EventServiceManager`, {
        eventId: data.eventId,
        serviceId: data.serviceId,
      });

    if (
      action === NotificationAction.EventManagement &&
      data.eventId &&
      data.userId
    ) {
      console.log(`This one here`);

      navigation.navigate(`EventManager`, {
        eventId: data.eventId,
      });
    }

    if (
      action === NotificationAction.EventApplication &&
      data.eventId &&
      data.serviceId
    ) {
      const eventId = data.eventId;
      const serviceId = data.serviceId;

      navigation.navigate(`EventManager`, {eventId});
      navigation.navigate(`ViewServiceApplicants`, {eventId});
      navigation.navigate(`ServiceDetails`, {
        eventId,
        serviceId,
        isAcceptable: true,
      });
    }

    if (
      action === NotificationAction.EventEdited &&
      data.eventId &&
      data.serviceId
    ) {
      navigation.navigate(`EventServiceManager`, {
        serviceId: data.serviceId,
        eventId: data.eventId,
      });
    }
  };

  return {
    notification,
    buttonText: buttonText(notification),

    onPress: onPress(notification),
  };
};

export default useNotificationPage;
