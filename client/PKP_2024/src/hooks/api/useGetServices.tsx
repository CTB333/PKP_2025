import React, {useCallback, useEffect, useState} from 'react';
import {IService} from '../../interfaces/service';
import {useIsFocused} from '@react-navigation/native';
import toString from '../../utils/toString';
import useLoadingError from '../utils/useLoadingError';
import useSocket from '../utils/useSocket';
import useNotificationCounts from '../utils/useNotificationCounts';
import {IUser} from '../../interfaces/user';
import {useUserStore} from '../../stores/useUserStore';
import useFetch from '../utils/useFetch';

type UseGetServices = {
  serviceIds?: string[];
  all?: boolean;
  fireOnNavigate?: boolean;
};

export enum ShowingServices {
  All = 'All',
  My = 'My Services',
}

export const useGetServices = ({
  serviceIds = [],
  all = true,
  fireOnNavigate = true,
}: UseGetServices) => {
  const user = useUserStore(state => state.user);
  const isFocused = useIsFocused();

  const {loading, setLoading, error, setError} = useLoadingError();
  const [allServices, setAllServices] = useState<IService[]>([]);
  const [showing, setShowing] = useState(ShowingServices.All);

  const {newEventNotifications, newServiceNotifications} =
    useNotificationCounts();

  const {post} = useFetch();

  useEffect(() => {
    getServices();
  }, [toString(serviceIds), all]);

  useEffect(() => {
    if (fireOnNavigate && isFocused && !loading) getServices();
  }, [fireOnNavigate, isFocused]);

  const getServices = async () => {
    if (serviceIds.length == 0 && all == false) return;

    setError(``);
    setLoading(true);

    const data = {
      all,
      serviceIds,
    };

    const res = await post<{services: IService[]}>(`/service/get`, data);

    setLoading(false);
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    setAllServices(res.data.services);
  };

  const filterServices = useCallback(
    (services: IService[], showing: ShowingServices, user: IUser) => {
      return services.filter(s =>
        showing === ShowingServices.All ? true : s.organizerId === user.userId,
      );
    },
    [],
  );

  const clearError = () => setError(``);

  return {
    services: filterServices(allServices, showing, user),
    notificationCount: newServiceNotifications.length,
    loading,
    error,
    showing,
    setShowing,
    clearError,
    getServices,
  };
};
