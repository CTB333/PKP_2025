import {useEffect} from 'react';
import useSocket from '../utils/useSocket';
import {IUser} from '../../interfaces/user';
import useLoadingError from '../utils/useLoadingError';
import useAsyncStorage from '../utils/useAsyncStorage';
import {DefaultUser, useUserStore} from '../../stores/useUserStore';
import useFetch from '../utils/useFetch';
import toString from '../../utils/toString';

const useLogin = (
  {email, password}: {email: string; password: string},
  onSuccess: () => void,
) => {
  const {loading, setLoading, error, setError, clearErr} = useLoadingError();
  const _user = useUserStore(state => state.user);
  const setUser = useUserStore(state => state.setUser);
  const {set} = useAsyncStorage();
  const {post} = useFetch();

  useEffect(() => {
    clearErr();
  }, [email, password]);

  const login = async () => {
    setError('');
    setUser(DefaultUser);

    if (email.length === 0) {
      return setError('Missing email');
    }
    if (password.length === 0) {
      return setError('Missing password');
    }

    console.log(`Ready to submit login`);

    setLoading(true);

    const res = await post<{user: IUser}>('/user/login', {email, password});

    setLoading(false);
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    set('userId', res.data.user.userId);
    setUser(res.data.user);
    onSuccess();
  };

  return {login, loading, error, clearErr};
};

export default useLogin;
