import {useEffect, useState} from 'react';
import useGetUser from './useGetUser';
import useAsyncStorage from '../utils/useAsyncStorage';
import {useSocketContext} from '../../context/SocketProvider';
import {useUserStore} from '../../stores/useUserStore';
import toString from '../../utils/toString';

type UseAutoLogin = {
  navigate: () => void;
};

const useAutoLogin = ({navigate}: UseAutoLogin) => {
  const {user, setUser, isLoggedIn} = useUserStore();
  const [userId, setUserId] = useState('');
  const {loading, user: foundUser, error} = useGetUser({userId});
  const {get, clear} = useAsyncStorage();
  const socket = useSocketContext();

  useEffect(() => {
    if (isLoggedIn()) return;
    login();
  }, [socket?.connected]);

  useEffect(() => {
    if (foundUser) setUser(foundUser);
  }, [toString(foundUser)]);

  // Possibly Dev Only
  useEffect(() => {
    if (error.length > 0) clear('userId');
  }, [error]);

  const login = async () => {
    const userId = await get('userId');
    if (!userId || isLoggedIn()) return;
    setUserId(userId);
  };

  return {user, loading};
};

export default useAutoLogin;
