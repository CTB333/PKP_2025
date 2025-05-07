import React, {useCallback, useEffect, useState} from 'react';
import useGetEvent from '../api/useGetEvent';
import useSocket from '../utils/useSocket';
import useLoadingError from '../utils/useLoadingError';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import {useLoading} from '../utils/useLoading';
import {useUserStore} from '../../stores/useUserStore';
import {IUser} from '../../interfaces/user';
import {areApplicationsClosed, isEventOver} from '../../utils/event';
import {EnlistableStatus} from '../../interfaces/enlistable';
import useEventManagerGraph from '../components/useEventManagerGraph';
import useFetch from '../utils/useFetch';
import {IEvent} from '../../interfaces/event';
import useTimeoutEffect from '../utils/useTimeoutEffect';

type UseEventManager = {
  eventId: string;
  onRemove: () => void;
};

const useEventManager = ({eventId, onRemove}: UseEventManager) => {
  const successMsg = useSuccessSnackBar();
  const {user, setUser} = useUserStore();

  const {
    loading: removeLoad,
    startLoad: startRemoveLoad,
    endLoad: endRemoveLoad,
  } = useLoading();
  const {error, setError, clear} = useLoadingError();
  useErrorSnackBar({error, clear});

  const {event, loading} = useGetEvent({eventId, fireOnNavigate: true});
  const applicationsClosed = event ? areApplicationsClosed(event) : false;
  const eventIsOver = event ? isEventOver(event) : false;

  const {post} = useFetch();

  const graph = useEventManagerGraph({event});

  const [showRefundWarning, setShowRefundWarning] = useState(true);

  useTimeoutEffect(
    () => {
      setShowRefundWarning(false);
    },
    [event?.eventId],
    10000,
  );

  // Selectable Options
  const getApplicantNumber = () => {
    if (!event) return 0;

    let total = event.vendors.length;

    return total;
  };

  const getEnlistedNumber = () => {
    if (!event) return 0;

    let total = event.vendors.filter(
      ven => ven.status === EnlistableStatus.Accepted,
    ).length;

    return total;
  };

  const deleteEvent = async () => {
    if (!event) return;
    startRemoveLoad();

    const res = await post<{user: IUser}>(`/event/remove`, {
      eventId: event.eventId,
      userId: user.userId,
    });

    endRemoveLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    setUser(res.data.user);
    successMsg(`Event deleted`);
    onRemove();
  };

  return {
    event,
    loading,
    removeLoad,
    showRefundWarning,

    applicationsClosed,
    eventIsOver,

    graph,

    getApplicantNumber,
    getEnlistedNumber,
    deleteEvent,
  };
};

export default useEventManager;
