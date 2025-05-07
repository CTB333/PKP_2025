import { useApi } from "./useApi";
import { useLoadingError } from "../utils";

export type RefreshStateType = {
  loading: boolean;
  refresh: () => void;
};

export const useRefreshState = (cb: () => void): RefreshStateType => {
  const [loadingState] = useLoadingError();
  const { GET_FAKE_DATA } = useApi();

  const refresh = () => {
    loadingState.startLoad();
    GET_FAKE_DATA(() => {
      cb();
      loadingState.endLoad();
    });
  };

  return {
    loading: loadingState.loading,
    refresh,
  };
};
