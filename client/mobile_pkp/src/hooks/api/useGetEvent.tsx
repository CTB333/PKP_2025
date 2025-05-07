import {useEffect, useRef, useState} from 'react';
import {useLoading} from '../utils/useLoading';
import useSocket from '../utils/useSocket';
import {IEvent} from '../../interfaces/event';
import {useIsFocused} from '@react-navigation/native';
import useAsyncEventUpdate from './useAsyncEventUpdate';
import useFetch from '../utils/useFetch';
import useLoadingError from '../utils/useLoadingError';
import useTimeoutEffect from '../utils/useTimeoutEffect';

type UseGetEvent = {
  eventId?: string;
  fireOnNavigate?: boolean;
};

const useGetEvent = ({eventId, fireOnNavigate = true}: UseGetEvent) => {
  const fetching = useRef(false);
  const isFocused = useIsFocused();

  const [event, setEvent] = useState<IEvent | undefined>(undefined);
  const {loading, startLoad, endLoad, error, setError, clearErr} =
    useLoadingError();
  const {get} = useFetch();

  useAsyncEventUpdate(incomingEventId => {
    if (incomingEventId !== eventId) return;
    getEvent();
  });

  useTimeoutEffect(
    () => {
      if (fetching.current) return;
      getEvent();
    },
    [eventId],
    250,
  );

  useEffect(() => {
    if (fireOnNavigate && isFocused && !loading) getEvent();
  }, [fireOnNavigate, isFocused]);

  const getEvent = async () => {
    if (!eventId) return;

    fetching.current = true;
    startLoad();

    let res = await get<{event: IEvent}>(`/event/${eventId}`);

    fetching.current = false;
    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    setEvent(res.data.event);
  };

  return {
    event,
    loading,
    error,
    getEvent,
    setEvent,
    clearErr,
  };
};

export default useGetEvent;
