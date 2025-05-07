import {useEffect} from 'react';
import {useUserStore} from '../../stores/useUserStore';

const useAuth = (unAuth: () => void) => {
  const {user, isLoggedIn} = useUserStore();

  useEffect(() => {
    if (!isLoggedIn()) unAuth();
  }, [user.userId]);

  return;
};

export default useAuth;
