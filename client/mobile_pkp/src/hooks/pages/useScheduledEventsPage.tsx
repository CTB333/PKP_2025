import React, {useState} from 'react';
import useLogout from '../api/useLogout';
import useGetEvents from '../api/useGetEvents';
import {useUserStore} from '../../stores/useUserStore';
import {isEventOver} from '../../utils/event';
import {NotificationType} from '../../interfaces/notifications';
import useGetUserLocation from '../utils/useGetUserLocation';
import {useUserLocationStore} from '../../stores/useUserLocationStore';
import {useSearchLocationContext} from '../../context/SearchLocationProvider';

export enum ShowingEvents {
  All = 'All',
  My = 'My',
}

const useScheduledEventsPage = () => {
  const user = useUserStore(state => state.user);
  const {
    location: userLocation,
    openModal: openSearchLocationModal,
    closeModal: closeSearchLocationModal,
  } = useSearchLocationContext();

  useGetUserLocation();

  const [showing, setShowing] = useState<ShowingEvents>(ShowingEvents.All);

  const getEventsHook = useGetEvents({
    fireOnNavigate: true,
    byLocation: showing !== ShowingEvents.My,
    eventIds: showing === ShowingEvents.My ? user.events : undefined,
  });

  const events = getEventsHook.events.filter(event =>
    showing === ShowingEvents.All
      ? !isEventOver(event)
      : user.events.includes(event.eventId),
  );
  const allNotifications = user.notifications.filter(
    notif => notif.type === NotificationType.Event,
  );
  const newNotifications = allNotifications.filter(notif => !notif.viewed);

  const closeAllModals = () => {
    closeSearchLocationModal();
    getEventsHook.dateRangeHook.closeModal();
  };

  return {
    ...getEventsHook,
    events,
    user,
    userLocation,
    showing,
    newNotifications,
    allNotifications,

    closeAllModals,
    openSearchLocationModal,
    setShowing,
  };
};

export default useScheduledEventsPage;
