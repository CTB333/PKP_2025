import {IUser} from '../../interfaces/user';
import {useUserStore, DefaultUser} from '../../stores/useUserStore';
import {subtractYears} from '../../utils/dates';
import useAsyncStorage from '../utils/useAsyncStorage';
import useFetch from '../utils/useFetch';
import useLoadingError from '../utils/useLoadingError';
import useSocket from '../utils/useSocket';

type UseSignUpProps = {
  firstName: string;

  lastName: string;

  userName: string;

  email: string;

  phone: string;

  password: string;

  rePassword: string;

  dob: number;
};

const useSignUp = (state: UseSignUpProps, onSuccess: () => void) => {
  const {loading, setLoading, error, setError, clearErr} = useLoadingError();
  const _user = useUserStore(state => state.user);
  const setUser = useUserStore(state => state.setUser);
  const {set} = useAsyncStorage();

  const {post} = useFetch();

  const valid = () => {
    if (state.firstName.length === 0)
      return setError(`All fields are required`);
    if (state.lastName.length === 0) return setError(`All fields are required`);
    if (state.userName.length === 0) return setError(`All fields are required`);
    if (state.email.length === 0) return setError(`All fields are required`);
    if (state.phone.length === 0) return setError(`All fields are required`);
    if (state.password.length === 0) return setError(`All fields are required`);
    if (state.rePassword.length === 0)
      return setError(`All fields are required`);
    if (state.dob === new Date().getTime())
      return setError(`All fields are required`);
    if (state.dob > subtractYears(new Date(), 18).getTime())
      return setError(`Must be 18 or older to sign up`);
    if (state.password !== state.rePassword)
      return setError(`Passwords Must Match`);

    return true;
  };

  const signUp = async () => {
    if (!valid()) return;

    const data = {
      userName: state.userName,
      firstName: state.firstName,
      lastName: state.lastName,
      email: state.email,
      phone: state.phone,
      password: state.password,
      dob: state.dob,
    };

    setLoading(true);

    const res = await post<{user: IUser}>(`/user/signup`, data);

    setLoading(false);
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    setUser(res.data.user);
    onSuccess();
    set('userId', res.data.user.userId);
  };

  return {
    signUp,
    loading,
    error,
  };
};

export default useSignUp;
