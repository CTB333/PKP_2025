import React, {useEffect, useState} from 'react';
import {useForm} from 'react-hook-form';
import {useFormError} from '../utils/useFormError';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import {useDebounce, useDebouncedCallback} from 'use-debounce';
import useFetch from '../utils/useFetch';
import useLoadingError from '../utils/useLoadingError';
import {IUser} from '../../interfaces/user';
import {useUserStore} from '../../stores/useUserStore';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import useIsOpen from '../utils/useIsOpen';
import useIsOpenArray from '../utils/useIsOpenArray';

type ChangePasswordForm = {
  oldPassword: string;
  newPassword: string;
  repeatPassword: string;
};

type UseChangePasswordPageProps = {
  onSuccess: () => void;
};

const useChangePasswordPage = ({onSuccess}: UseChangePasswordPageProps) => {
  const {user, setUser} = useUserStore();

  const successMsg = useSuccessSnackBar();

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');

  const [oldPasswordHidden, _ooph, _coph, setOldPasswordHidden] =
    useIsOpenArray(true);
  const [newPasswordHidden, _onph, _cnph, setNewPasswordHidden] =
    useIsOpenArray(true);
  const [repeatPasswordHidden, _orph, _crph, setRepeatPasswordHidden] =
    useIsOpenArray(true);

  const [debouncedPwd] = useDebounce(oldPassword, 250);

  const [oldPasswordValid, setOldPasswordValid] = useState(false);

  const {post} = useFetch();
  const {loading, startLoad, endLoad, error, setError, clear} =
    useLoadingError();
  useErrorSnackBar({error, clear});

  const canSubmit =
    newPassword.length > 0 &&
    repeatPassword === newPassword &&
    oldPasswordValid;

  useEffect(() => {
    validateOldPassword();
  }, [debouncedPwd]);

  const validateOldPassword = async () => {
    const res = await post<{valid: boolean}>('/user/password/valid', {
      password: oldPassword,
      userId: user.userId,
    });

    if (res.err || !res.data) return setOldPasswordValid(false);

    setOldPasswordValid(res.data.valid);
  };

  const submitNewPassword = async () => {
    startLoad();

    const res = await post<{user: IUser}>('/user/password/update', {
      password: newPassword,
      userId: user.userId,
    });

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    setUser(res.data.user);
    successMsg(`Password saved`);
    onSuccess();
  };

  return {
    oldPassword,
    newPassword,
    repeatPassword,
    oldPasswordValid,
    canSubmit,
    loading,

    oldPasswordHidden,
    newPasswordHidden,
    repeatPasswordHidden,

    setOldPasswordHidden,
    setNewPasswordHidden,
    setRepeatPasswordHidden,

    setOldPassword,
    setNewPassword,
    setRepeatPassword,

    submitNewPassword,
  };
};

export default useChangePasswordPage;
