import {View, Text} from 'react-native';
import React, {useEffect, useState} from 'react';

const useErrorSnack = (
  error: string,
  clearErr: () => void = () => {},
): [boolean, () => void] => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (error.length > 0) {
      setVisible(true);
    } else {
      dismiss();
    }
  }, [error]);

  const dismiss = () => {
    setVisible(false);
    clearErr();
  };

  return [visible, dismiss];
};

export default useErrorSnack;
