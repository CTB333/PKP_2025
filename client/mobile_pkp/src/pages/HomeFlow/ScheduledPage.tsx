import React from 'react';
import useHeader from '../../hooks/components/useHeader';
import {ScheduledScreenProps} from '../../navigation/TypesScreens';
import EventCard from '../../components/cards/EventCard';
import PageScroll from '../../components/PageScroll';
import {LoadingCards} from '../../components/cards/LoadingCards';
import Spacing from '../../components/Spacing';
import DateRangeModal from '../../components/modals/DateRangeModal';
import useScheduledEventsPage, {
  ShowingEvents,
} from '../../hooks/pages/useScheduledEventsPage';
import {NotificationType} from '../../interfaces/notifications';
import {PageNames} from '../../navigation/PageNames';

const ScheduledPage = ({navigation}: ScheduledScreenProps) => {
  const {
    user,
    userLocation,
    dateRangeHook,
    events,
    loading,
    showing,
    allNotifications,
    newNotifications,

    closeAllModals,
    getEvents,
    setShowing,
    openSearchLocationModal,
  } = useScheduledEventsPage();

  useHeader({
    pageName: PageNames.Scheduled,
    leftIcons: [
      user.events.length > 0
        ? {
            icon: 'sort-variant',
            menuOptions: [
              {
                title: 'All',
                active: showing === ShowingEvents.All,
                onPress: () => setShowing(ShowingEvents.All),
              },
              {
                title: 'My Events',
                active: showing === ShowingEvents.My,
                onPress: () => setShowing(ShowingEvents.My),
              },
            ],
          }
        : null,
      {icon: 'calendar', onPress: () => dateRangeHook.openModal()},
    ],
    title: `${showing === ShowingEvents.My ? 'My ' : ''}Events`,
    subTitle:
      showing === ShowingEvents.My
        ? undefined
        : userLocation
        ? `${userLocation.city}, ${userLocation.state}`
        : undefined,
    onSubTitle: openSearchLocationModal,
    rightIcons: [
      allNotifications.length > 0
        ? {
            icon: 'bell',
            badge:
              newNotifications.length > 0 ? newNotifications.length : undefined,
            onPress: () => {
              closeAllModals();
              navigation.navigate('Notifications', {
                type: NotificationType.Event,
              });
            },
          }
        : undefined,
      {
        icon: 'plus-circle',
        onPress: () => {
          closeAllModals();
          navigation.navigate('CreateEvent');
        },
      },
    ],
    deps: [
      showing,
      user.events.length,
      allNotifications.length,
      newNotifications.length,
      userLocation?.city,
      navigation.isFocused(),
    ],
  });

  const toEvent = (eventId: string) => {
    closeAllModals();
    navigation.navigate('EventDetails', {eventId});
  };

  return (
    <PageScroll onRefresh={getEvents}>
      {loading ? (
        <LoadingCards />
      ) : (
        events.map(ev => {
          return (
            <EventCard
              isActive
              onPress={() => toEvent(ev.eventId)}
              key={ev.eventId}
              vendorTimer
              {...ev}
            />
          );
        })
      )}
      <Spacing vertical={150} />

      <DateRangeModal {...dateRangeHook} />
    </PageScroll>
  );
};

export default ScheduledPage;
