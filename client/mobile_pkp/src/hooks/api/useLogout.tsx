import useAsyncStorage from '../utils/useAsyncStorage';
import {DefaultUser, useUserStore} from '../../stores/useUserStore';

const useLogout = () => {
  const {clear} = useAsyncStorage();
  const setUser = useUserStore(state => state.setUser);

  const logout = () => {
    setUser(DefaultUser);
    clear('userId');
  };

  return logout;
};

export default useLogout;
