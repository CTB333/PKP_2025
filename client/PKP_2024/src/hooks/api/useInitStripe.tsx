import React, {useRef, useState} from 'react';
import useLoadingError from '../utils/useLoadingError';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useFetch from '../utils/useFetch';
import useTimeoutEffect from '../utils/useTimeoutEffect';

const useInitStripe = () => {
  const fetching = useRef(false);
  const [publishKey, setPublishKey] = useState('');

  const {error, setError, clear} = useLoadingError();
  useErrorSnackBar({error, clear});

  const {get} = useFetch();

  useTimeoutEffect(
    () => {
      if (fetching.current) return;
      getKey();
    },
    [],
    250,
  );

  const getKey = async () => {
    fetching.current = true;

    const res = await get<{key?: string; err?: string}>('/payment/keys/init');

    fetching.current = false;
    if (res.err) return setError(res.err);

    if (res.data?.err) return setError(res.data.err);

    if (res.data?.key) return setPublishKey(res.data.key);
  };

  return publishKey;
};

export default useInitStripe;
