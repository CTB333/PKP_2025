import { useEffect, useState } from "react";
import { IService } from "../../interfaces";
import { useLoadingError } from "../utils";
import { useApi } from "./useApi";

export type ServiceStateType = {
  services: IService[];
  loading: boolean;

  getServices: () => void;
};

export const useServiceState = (): ServiceStateType => {
  const [services, setServices] = useState<IService[]>([]);

  const [loadingState, errorState] = useLoadingError();
  const { postGetServices } = useApi();

  useEffect(() => {
    getServices();
  }, []);

  const getServices = () => {
    loadingState.startLoad();
    postGetServices((response) => {
      loadingState.endLoad();

      if (response.err || !response.data)
        return errorState.setErr(response.err ?? "Internal Service Error");

      setServices(response.data.services);
    });
  };

  return {
    services,
    loading: loadingState.loading,

    getServices,
  };
};
