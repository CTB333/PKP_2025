import React, {useCallback, useEffect, useState} from 'react';
import {IService} from '../../interfaces/service';
import useSocket from '../utils/useSocket';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useLoadingError from '../utils/useLoadingError';
import useFetch from '../utils/useFetch';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import {useFocusEffect, useIsFocused, useRoute} from '@react-navigation/native';
import toString from '../../utils/toString';
import useEffectOnce from '../utils/useEffectOnce';
import useEffectAfterInitial from '../utils/useEffectAfterInitial';

type UseGetService = {
  serviceId?: string;
  fireOnNavigate?: boolean;
};

const useGetService = ({serviceId, fireOnNavigate = true}: UseGetService) => {
  const route = useRoute();

  const [service, setService] = useState<IService | undefined>(undefined);

  const {loading, startLoad, endLoad, error, setError, clearErr} =
    useLoadingError();
  useErrorSnackBar({error, clear: clearErr});

  const {get} = useFetch();

  useEffectAfterInitial(() => {
    getService();
  }, [serviceId]);

  useEffectOnce(() => {
    if (!fireOnNavigate) return;
    getService();
  });

  const getService = async () => {
    if (!serviceId || serviceId.length === 0 || loading) return;

    startLoad();

    const res = await get<{service: IService}>(`/service/${serviceId}`);

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    setService(res.data.service);
  };

  return {
    service,
    loading,
    getService,
  };
};

export default useGetService;
