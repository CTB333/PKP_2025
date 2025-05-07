import {View, Text} from 'react-native';
import React, {useEffect, useState} from 'react';
import useSocket from '../utils/useSocket';
import useLoadingError from '../utils/useLoadingError';
import {IUser} from '../../interfaces/user';
import useFetch from '../utils/useFetch';
import toString from '../../utils/toString';

type UseGetUser = {
  userId?: string;
};

const useGetUser = ({userId}: UseGetUser) => {
  const [user, setUser] = useState<IUser | undefined>(undefined);

  const {loading, error, setError, setLoading, clearErr} = useLoadingError();
  const {get} = useFetch();

  useEffect(() => {
    if (userId && userId.length > 0) getUser();
  }, [userId]);

  const getUser = async () => {
    if (!userId) return;

    setLoading(true);
    setUser(undefined);

    const res = await get<{user: IUser}>(`/user/${userId}`);

    setLoading(false);
    if (res.err || !res.data)
      return setError(res?.err ?? 'Internal Service Error');

    setUser(res.data.user);
  };

  return {
    user,
    loading,
    error,
    clearErr,
    getUser,
    setUser,
  };
};

export default useGetUser;
