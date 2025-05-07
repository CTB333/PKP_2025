import { useEffect } from "react";

export const useTimeoutEffect = (
  cb: () => void,
  deps: any[],
  delay: number = 250
) => {
  useEffect(() => {
    const timeout = setTimeout(cb, delay);
    return () => {
      clearTimeout(timeout);
    };
  }, deps);
};
