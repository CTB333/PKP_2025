import React, {useEffect, useRef} from 'react';
import useTimeoutEffect from './useTimeoutEffect';

const useEffectAfterInitial = (
  callback: () => void | (() => void),
  deps: any[] = [],
) => {
  const initial = useRef(false);

  useTimeoutEffect(
    () => {
      initial.current = true;
    },
    [],
    100,
  );

  useEffect(() => {
    if (!initial.current) return;

    const cleanup = callback();

    return () => {
      if (cleanup) cleanup();
    };
  }, deps);
};

export default useEffectAfterInitial;
