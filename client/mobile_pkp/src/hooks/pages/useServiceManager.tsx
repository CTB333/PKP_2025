import React, {useCallback, useEffect, useState} from 'react';
import useGetService from '../api/useGetService';
import useSocket from '../utils/useSocket';
import useLoadingError from '../utils/useLoadingError';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import {useUserStore} from '../../stores/useUserStore';
import {IUser} from '../../interfaces/user';
import useGetEvents from '../api/useGetEvents';
import {useTheme} from 'react-native-paper';
import {EnlistableStatus} from '../../interfaces/enlistable';
import toString from '../../utils/toString';
import useFetch from '../utils/useFetch';
import {IService} from '../../interfaces/service';
import {SwipeCalendarDate} from '../../components/calendar/SwipeCalendarProvider';
import {IEvent} from '../../interfaces/event';
import COLORS from '../../constants/Colors';
import {hexOpacity} from '../../utils/colors';
import {useModalState} from '../utils/useModalState';
import {useLoading} from '../utils/useLoading';
import useTimeoutEffect from '../utils/useTimeoutEffect';

type UseServiceManager = {
  serviceId: string;
  onRemove: () => void;
};

const useServiceManager = ({serviceId, onRemove}: UseServiceManager) => {
  const {user, setUser} = useUserStore();
  const successMsg = useSuccessSnackBar();

  const {
    isModalOpen: showInfo,
    openModal: openInfo,
    closeModal: closeInfo,
  } = useModalState();

  const {
    service,
    loading: serviceLoading,
    getService,
  } = useGetService({
    serviceId,
    fireOnNavigate: true,
  });
  const {
    events,
    loading: eventsLoading,
    getEvents,
  } = useGetEvents({
    eventIds: service?.events ?? [],
    all: false,
    fireOnNavigate: false,
  });

  // const pageLoading = serviceLoading || eventsLoading;
  const {
    loading: pageLoading,
    endLoad: endPageLoad,
    startLoad: startPageLoad,
  } = useLoading(true);

  const {
    loading: removeLoad,
    error,
    startLoad,
    endLoad,
    clear,
    setError,
  } = useLoadingError();
  useErrorSnackBar({error, clear});

  const {post} = useFetch();

  const [eventDates, setEventDates] = useState<SwipeCalendarDate[]>([]);
  const [eventDatesLoading, setEventDatesLoading] = useState(false);

  useTimeoutEffect(
    () => {
      if (serviceLoading || eventsLoading) startPageLoad();
      else endPageLoad();
    },
    [serviceLoading, eventsLoading],
    250,
  );

  useEffect(() => {
    transformEventsToSwipeDates();
  }, [toString(events)]);

  const deleteService = async () => {
    startLoad();

    const res = await post<{user: IUser; service: IService}>(
      '/service/remove',
      {serviceId, userId: user.userId},
    );

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    setUser(res.data.user);
    successMsg(`Service removed, applications rescinded`);
    onRemove();
  };

  const refreshPage = () => {
    getService();
    getEvents();
  };

  const eventToSwipeDates = useCallback(
    (event: IEvent): SwipeCalendarDate[][] => {
      const swipeDates: SwipeCalendarDate[][] = [];
      const service = event.vendors.find(
        vendor => vendor.serviceId === serviceId,
      );

      if (!service) return swipeDates;

      const color = hexOpacity(
        service.status === EnlistableStatus.Accepted
          ? COLORS.primary
          : COLORS.secondary,
        0.75,
      );

      for (let dateId of service.dates) {
        const eventDate = event.dates.find(date => date.dateId === dateId)!;

        const start = new Date(eventDate.start);
        const end = new Date(eventDate.end);

        // if (start.toDateString() !== end.toDateString())

        swipeDates.push([
          {
            date: start,
            highlightIds: [event.eventId],
            color,
            dataId: dateId,
            isEnd: false,
          },
          {
            date: end,
            highlightIds: [event.eventId],
            color,
            dataId: dateId,
            isEnd: true,
          },
        ]);

        // swipeDates.push({
        //   date: end,
        //   highlightIds: [event.eventId],
        //   color,
        //   dataId: dateId,
        //   isEnd: true,
        // });

        // swipeDates.push({
        //   date: start,
        //   highlightIds: [event.eventId],
        //   color,
        //   dataId: dateId,
        //   isEnd: false,
        // });
      }

      return swipeDates;
    },
    [],
  );

  const transformEventsToSwipeDates = useCallback(() => {
    setEventDatesLoading(true);

    let firstTransformation: SwipeCalendarDate[][] = [];

    for (let event of events) {
      firstTransformation = firstTransformation.concat(
        eventToSwipeDates(event),
      );
    }

    // firstTransformation.sort((a, b) => a.date.getTime() - b.date.getTime());

    const readableSwipeDate = (d: SwipeCalendarDate) => ({
      ...d,
      date: d.date.toLocaleString(),
    });

    const isDateBetween = (date: Date, start: Date, end: Date) =>
      date.getTime() >= start.getTime() && date.getTime() <= end.getTime();

    const visitedDates: number[] = [];
    const swipeDates: SwipeCalendarDate[][] = [];

    for (let pair of firstTransformation) {
      let isStartConflicting = false;
      let isEndConflicting = false;

      for (let checkPair of swipeDates) {
        if (isDateBetween(pair[0].date, checkPair[0].date, checkPair[1].date)) {
          // Conflict on day one
          isStartConflicting = true;

          let conflictingDate =
            pair[0].date.toDateString() === checkPair[0].date.toDateString()
              ? checkPair[0]
              : checkPair[1];

          conflictingDate.color = hexOpacity(COLORS.tertiary, 0.75);
          conflictingDate.highlightIds = conflictingDate.highlightIds.concat(
            pair[0].highlightIds,
          );
        }

        if (isDateBetween(pair[1].date, checkPair[0].date, checkPair[1].date)) {
          // Conflict on day two
          isEndConflicting = true;

          let conflictingDate =
            pair[1].date.toDateString() === checkPair[0].date.toDateString()
              ? checkPair[0]
              : checkPair[1];

          conflictingDate.color = hexOpacity(COLORS.tertiary, 0.5);
          conflictingDate.highlightIds = conflictingDate.highlightIds.concat(
            pair[1].highlightIds,
          );
        }
      }

      let pushingArray: SwipeCalendarDate[] = [];

      if (!isStartConflicting && !isEndConflicting) pushingArray = pair;

      if (!isStartConflicting && isEndConflicting) pushingArray.push(pair[0]);

      if (isStartConflicting && !isEndConflicting) pushingArray.push(pair[1]);

      swipeDates.push(pushingArray);
    }

    setEventDates(swipeDates.flatMap(d => d));
    setEventDatesLoading(false);
  }, [toString(events)]);

  const onInfoPress = () => openInfo();

  return {
    service,

    removeLoad,
    pageLoading,

    eventDates,
    eventDatesLoading,

    showInfo,

    closeInfo,
    deleteService,
    refreshPage,
    onInfoPress,
  };
};

export default useServiceManager;
