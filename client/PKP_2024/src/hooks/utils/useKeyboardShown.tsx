import React, {useEffect} from 'react';
import {Keyboard} from 'react-native';
import {useKeyboardStore} from '../../stores/useKeyboardShown';

const useKeyboardShown = () => {
  const {isShown, showKeyboard, hideKeyboard} = useKeyboardStore();

  useEffect(() => {
    let showListener = Keyboard.addListener('keyboardWillShow', showKeyboard);
    let hideListener = Keyboard.addListener('keyboardWillHide', hideKeyboard);

    return () => {
      showListener.remove();
      hideListener.remove();
      hideKeyboard();
    };
  }, []);

  return isShown;
};

export default useKeyboardShown;
