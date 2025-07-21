import {useCallback, useEffect, useState} from 'react';
import useGetService from '../api/useGetService';
import useLoadingError from '../utils/useLoadingError';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import {useUserStore} from '../../stores/useUserStore';
import {IUser} from '../../interfaces/user';
import useGetEvents from '../api/useGetEvents';
import toString from '../../utils/toString';
import useFetch from '../utils/useFetch';
import {IService} from '../../interfaces/service';
import {SwipeCalendarDate} from '../../components/calendar/SwipeCalendarProvider';
import COLORS from '../../constants/Colors';
import {hexOpacity} from '../../utils/colors';
import {useModalState} from '../utils/useModalState';
import {useLoading} from '../utils/useLoading';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import {getConflictingDates} from '../../utils/dates';
import moment from 'moment';
import {
  EnlistableStatus,
  IEnlistableService,
} from '../../interfaces/enlistable';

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

  const transformEventsToSwipeDates = useCallback(() => {
    setEventDatesLoading(true);

    // Get the services from the event ([eventId, service])[]
    const serviceListedOnEvents = events.map(
      (event): [string, IEnlistableService] => [
        event.eventId,
        event.vendors.find(vendor => vendor.serviceId === serviceId)!,
      ],
    );
    // Find the dates that the service actually applied to on every event
    // Where the id for each index is `{eventId}+{dateId}`
    const vendorAttendingDatesForEvent = serviceListedOnEvents.flatMap(
      vendorEventArray =>
        (vendorEventArray[1]?.dates ?? []).map(
          dateId => `${vendorEventArray[0]}+${dateId}`,
        ),
    );

    // Turn all dates on all events the service has gone to into a format that is usable later on
    // Where the id for each index is `{eventId}+{dateId}`
    const allEventDates = events
      .flatMap(event =>
        event.dates.map(date => ({
          ...date,
          dateId: `${event.eventId}+${date.dateId}`,
        })),
      )
      // Remove dates that the vendor has not applied to
      .filter(date => vendorAttendingDatesForEvent.includes(date.dateId));
    // Calculate conflicts
    const conflictingEventDates = getConflictingDates(allEventDates);
    // Split start & end dates from combined items into individual items
    const conflictingDates = conflictingEventDates.flatMap(date => [
      {
        dateId: `${date.dateId}+start`,
        date: date.start,
        dateString: new Date(date.start).toLocaleDateString(),
        conflicting: date.hasOverlap,
      },
      {
        dateId: `${date.dateId}+end`,
        date: date.end,
        dateString: new Date(date.end).toLocaleDateString(),
        conflicting: date.hasOverlap,
      },
    ]);

    // Should help access correct value & reduce time to do such
    const dict = new Map<string, Set<string>>();

    // Group all conflicting start & end dates for all the events by a date string (mm/dd/yyyy)
    // Use set to ensure no date id is added twice though should not be a worry from above steps
    conflictingDates.forEach((date, i) => {
      const value = dict.get(date.dateString);
      const newDateId = `${date.dateId}+${i}`;
      if (value) value.add(newDateId);
      else dict.set(date.dateString, new Set([newDateId]));
    });

    const dictKeys = Array.from(dict.keys());

    // For each date string (key) put together the data needed to display on the calendar component
    const swipeDates: SwipeCalendarDate[] = dictKeys.map((key, i) => {
      const date = moment(key, 'MM/DD/YYYY').toDate();

      const conflictDateIds = Array.from(dict.get(key)!);

      // Map the dateIds into a unique array of eventIds
      const conflictEventsForKey = Array.from(
        new Set(
          conflictDateIds.map(finalId => {
            const idSplit = finalId.split('+');
            return idSplit[0];
          }),
        ),
      );
      const conflictEventVendors = conflictEventsForKey.map(
        eventId =>
          serviceListedOnEvents.find(
            eventVendorArray => eventVendorArray[0] === eventId,
          )!,
      );
      const hasAnyAcceptedVendors = conflictEventVendors.reduce(
        (prev, curr) => curr[1].status === EnlistableStatus.Accepted || prev,
        false,
      );

      const conflictDatesById = conflictDateIds.map(finalId => {
        const idSplit = finalId.split('+');
        return conflictingDates[parseInt(idSplit[idSplit.length - 1], 10)];
      });
      const hasConflict = conflictDatesById.reduce(
        (preVal, curr) => preVal || curr.conflicting,
        false,
      );

      const isEndingDay = false;

      let color = COLORS.secondary;
      let opacity = 0.75;

      const swipeDateValue: SwipeCalendarDate = {
        dataId: key,
        date: date,
        highlightIds: conflictEventsForKey,
        color: 'green',
        isEnd: isEndingDay,
      };

      if (hasConflict) {
        color = COLORS.tertiary;
      }

      if (!hasConflict && hasAnyAcceptedVendors) {
        color = COLORS.primary;
      }

      if (date.getTime() < new Date().getTime()) {
        color = COLORS.secondary;
        opacity = 0.45;
      }

      swipeDateValue.color = hexOpacity(color, opacity);

      return swipeDateValue;
    });

    setEventDates(swipeDates);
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
