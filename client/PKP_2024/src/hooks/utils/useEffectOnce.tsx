import React, {useEffect, useRef} from 'react';

const useEffectOnce = (callback: () => void | (() => void)) => {
  const ranOnce = useRef(false);

  useEffect(() => {
    if (ranOnce.current) return;

    ranOnce.current = true;
    const cleanUp = callback();

    return () => {
      if (cleanUp) cleanUp();
    };
  }, []);

  const reset = () => {
    ranOnce.current = false;
  };

  return reset;
};

export default useEffectOnce;
