import { useState } from "react";
import { errorTransformer } from "../../utility";

export type LoadingState = {
  loading: boolean;
  loadingChange: number;
  setLoading: (value: boolean) => void;
  startLoad: () => void;
  endLoad: () => void;
};

export type ErrorState = {
  err: string;
  errChange: number;
  setErr: (err: string) => boolean;
  clear: () => void;
};

export const useLoadingError = (): [LoadingState, ErrorState] => {
  const [loading, setLoadingState] = useState(false);
  const [err, setErrState] = useState("");

  const [loadingChange, setLoadingChange] = useState(0);
  const [errChange, setErrChange] = useState(0);

  const setLoading = (value: boolean) => {
    setLoadingState(value);
    setLoadingChange((prev) => prev + 1);
  };

  const setErr = (val: string) => {
    setErrState(errorTransformer(val));
    setErrChange((prev) => prev + 1);
    return false;
  };

  const startLoad = () => setLoading(true);

  const endLoad = () => setLoading(false);

  const clear = () => {
    setErr("");
    setErrChange(0);
  };

  return [
    {
      loading,
      loadingChange,
      setLoading,
      startLoad,
      endLoad,
    },
    { err, errChange, setErr, clear },
  ];
};
