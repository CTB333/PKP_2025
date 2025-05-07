import React, {useRef} from 'react';

type Callback = () => Promise<void> | void;

const useTimeout = (cb: Callback = () => {}, duration: number = 500) => {
  const timeout = useRef<NodeJS.Timeout | null>(null);
  const callback = useRef<Callback>(cb);
  const waitMs = useRef<number>(duration);

  const set = (cb: Callback, duration: number = 500) => {
    clear();

    callback.current = cb;
    waitMs.current = duration;
    timeout.current = setTimeout(cb, duration);
  };

  const run = () => {
    set(callback.current, waitMs.current);
  };

  const clear = () => {
    if (!timeout.current) return;

    clearTimeout(timeout.current);
  };

  return {
    set,
    run,
    clear,
  };
};

export default useTimeout;
