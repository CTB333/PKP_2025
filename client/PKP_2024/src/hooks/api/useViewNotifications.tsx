import React from 'react';
import {useUserStore} from '../../stores/useUserStore';
import useFetch from '../utils/useFetch';
import {IUser} from '../../interfaces/user';
import useLoadingError from '../utils/useLoadingError';

const useViewNotifications = () => {
  const {user, setUser} = useUserStore();

  const {loading, setLoading, error, setError, clear} = useLoadingError();
  const {post} = useFetch();

  const viewNotifications = async (notificationIds: string[]) => {
    if (notificationIds.length === 0) return;

    setLoading(true);

    const res = await post<{user: IUser}>(`/user/notifications/view`, {
      userId: user.userId,
      notificationIds: notificationIds,
    });

    setLoading(false);
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    setUser(res.data.user);
  };

  return {
    error,
    loading,
    viewNotifications,
    clear,
  };
};

export default useViewNotifications;
