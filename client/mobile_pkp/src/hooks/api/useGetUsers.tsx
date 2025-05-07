import React, {useEffect, useState} from 'react';
import useFetch from '../utils/useFetch';
import toString from '../../utils/toString';
import {IUser} from '../../interfaces/user';
import {useIsFocused} from '@react-navigation/native';
import useLoadingError from '../utils/useLoadingError';

type UseGetUsersProps = {
  userIds?: string[];
  fireOnNavigate?: boolean;
};

const useGetUsers = ({
  userIds = [],
  fireOnNavigate = true,
}: UseGetUsersProps) => {
  const isFocused = useIsFocused();

  const {loading, setLoading, error, setError} = useLoadingError();
  const [users, setUsers] = useState<IUser[]>([]);

  const {post} = useFetch();

  useEffect(() => {
    if (fireOnNavigate && isFocused && !loading) getUsers();
  }, [fireOnNavigate, isFocused, toString(userIds)]);

  const getUsers = async () => {
    if (userIds.length == 0) return;

    setError(``);
    setLoading(true);

    const data = {
      userIds,
    };

    const res = await post<{users: IUser[]}>(`/user/get`, data);

    setLoading(false);
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    setUsers(res.data.users);
  };

  const clearError = () => setError(``);

  return {
    users,
    loading,
    error,
    clearError,
    getUsers,
  };
};

export default useGetUsers;
