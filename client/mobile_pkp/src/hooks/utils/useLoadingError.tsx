import {View, Text} from 'react-native';
import React, {useState} from 'react';

const useLoadingError = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const clearErr = () => setError('');

  const startLoad = () => setLoading(true);
  const endLoad = () => setLoading(false);

  return {
    loading,
    setLoading,
    startLoad,
    endLoad,
    error,
    setError: (val: string) => {
      setError(val);
      return false;
    },
    clearErr,
    clear: clearErr,
  };
};

export default useLoadingError;
