import { useEffect, useState } from "react";

export const useSessionStorage = (
  key?: string
): [string | undefined, (val?: string) => void] => {
  const [value, setValue] = useState<string | undefined>();

  useEffect(() => {
    getSessionKey();
  }, [key]);

  const getSessionKey = () => {
    if (!key) return;
    try {
      const item = sessionStorage.getItem(key);
      setValue(item ? item : undefined);
    } catch (e) {
      console.log(`Session storage ${key} could not be found`);
    }
  };

  const setSessionKey = (val?: string) => {
    if (!key) return;
    try {
      sessionStorage.setItem(key, val ? val : "");
    } catch (e) {
      console.log(`Session storage ${key} could not be set`);
    }
  };

  return [value, setSessionKey];
};
