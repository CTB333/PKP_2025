import React, {useEffect} from 'react';
import {useSnackBarStore} from '../../stores/useSnackBarStore';

type UseErrorSnackBar = {
  error?: string;
  clear?: () => void;
};

const useErrorSnackBar = ({error, clear = () => {}}: UseErrorSnackBar = {}) => {
  const errorSnackBar = useSnackBarStore(state => state.errorMsg);
  const setCallBack = useSnackBarStore(state => state.setCallBack);

  useEffect(() => {
    setCallBack(clear);
  }, []);

  useEffect(() => {
    if (error && error.length > 0) errorSnackBar(error);
  }, [error]);

  return errorSnackBar;
};

export default useErrorSnackBar;
