import {View, Text} from 'react-native';
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {IEvent} from '../../interfaces/event';
import useSocket from '../utils/useSocket';
import useLoadingError from '../utils/useLoadingError';
import toString from '../../utils/toString';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import useErrorSnack from '../snackbar/useErrorSnack';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import {useModalState} from '../utils/useModalState';
import useDateRange, {UseDateRangeProps} from '../utils/useDateRange';
import {IEventDate} from '../../interfaces/dates';
import useFetch from '../utils/useFetch';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import useAsyncEventUpdate from './useAsyncEventUpdate';
import useEffectAfterInitial from '../utils/useEffectAfterInitial';
import useEffectOnce from '../utils/useEffectOnce';
import {useUserLocationStore} from '../../stores/useUserLocationStore';
import {useSearchLocationContext} from '../../context/SearchLocationProvider';
import Log from '../../utils/log';

type UseGetEvents = {
  eventIds?: string[];
  all?: boolean;
  byLocation?: boolean;
  fireOnNavigate?: boolean;

  dateRangeProps?: UseDateRangeProps;
};

const useGetEvents = ({
  eventIds = [],
  all = true,
  byLocation = false,
  fireOnNavigate = true,
  dateRangeProps,
}: UseGetEvents) => {
  const {location: userLocation, radius} = useSearchLocationContext();

  const {loading, setLoading, error, setError, clear} = useLoadingError();
  useErrorSnackBar({error, clear});

  const [allEvents, setEvents] = useState<IEvent[]>([]);
  const {post} = useFetch();

  const dateRangeHook = useDateRange(dateRangeProps);
  const {viewAll} = dateRangeHook;
  const events = viewAll ? allEvents : allEvents.filter(dateRangeHook.filter);

  useTimeoutEffect(
    () => {
      if (loading) return;
      getEvents();
    },
    [toString(eventIds), all, toString(userLocation), radius],
    350,
  );

  useEffectOnce(() => {
    if (fireOnNavigate && !loading) getEvents();
  });

  useFocusEffect(
    useCallback(() => {
      if (fireOnNavigate && !loading) getEvents();
    }, []),
  );

  useAsyncEventUpdate(eventId => {
    if (!eventIds.includes(eventId)) return;
    getEvents();
  });

  const getEvents = async () => {
    if (eventIds.length === 0 && all === false) return;

    setError(``);
    setLoading(true);

    let location:
      | {
          lat: number;
          lng: number;
          radius: number;
        }
      | undefined;

    if (byLocation && userLocation) {
      location = {
        lat: userLocation.lat,
        lng: userLocation.lng,
        radius,
      };
    }

    const data = {
      all,
      eventIds,
      location,
    };

    const res = await post<{events: IEvent[]}>(`/event/get`, data);

    setLoading(false);
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    setEvents(res.data.events);
  };

  return {
    events,
    loading,
    dateRangeHook,

    getEvents,
  };
};

export default useGetEvents;
