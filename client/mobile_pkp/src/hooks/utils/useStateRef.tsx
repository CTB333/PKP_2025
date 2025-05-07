import React, {useRef, useState} from 'react';

const useStateRef = <T,>(
  initialState: T,
): [T, T, (state: T) => void, (stateFunc: (prev: T) => T) => void] => {
  const stateRef = useRef<T>(initialState);
  const [state, _setState] = useState<T>(initialState);

  const setState = (state: T) => {
    stateRef.current = state;
    _setState(state);
  };

  const setStateFunc = (stateFunc: (prev: T) => T) => {
    _setState(prev => {
      const value = stateFunc(prev);
      stateRef.current = value;
      return value;
    });
  };

  return [state, stateRef.current, setState, setStateFunc];
};

export default useStateRef;
