import { useNavigate } from "react-router";
import { useServicesContext, useUsersContext } from "../../../providers";
import { IService } from "../../../interfaces";

export const useAdminServicesPage = () => {
  const serviceState = useServicesContext();
  const userState = useUsersContext();

  const navigate = useNavigate();

  const loading = serviceState.loading || userState.loading;

  const reload = () => {
    serviceState.getServices();
    userState.getUsers();
  };

  const toService = (service: IService) => {
    navigate(`/admin/services/${service.serviceId}`);
  };

  return {
    ...serviceState,
    ...userState,
    loading,

    reload,
    toService,
  };
};
