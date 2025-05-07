import { useEffect, useState } from "react";
import { IAdmin } from "../../interfaces";
import { useLoadingError } from "../utils";
import { useApi } from "./useApi";

export type AdminStateType = {
  admins: IAdmin[];
  loading: boolean;

  getAdmins: () => void;
};

export const useAdminState = (): AdminStateType => {
  const [admins, setAdmins] = useState<IAdmin[]>([]);

  const [loadingState, errorState] = useLoadingError();
  const { postGetAllAdmins } = useApi();

  useEffect(() => {
    getAdmins();
  }, []);

  const getAdmins = () => {
    loadingState.startLoad();

    postGetAllAdmins((response) => {
      loadingState.endLoad();

      if (response?.err || !response.data)
        return errorState.setErr(response?.err ?? `Internal Service Error`);

      setAdmins(response.data.admins);
    });
  };

  return {
    admins,
    loading: loadingState.loading,

    getAdmins,
  };
};
