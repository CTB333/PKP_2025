import React from "react";
import { useParams } from "react-router";
import { useServicesContext } from "../../providers";

export const useServicePage = () => {
  const { serviceId } = useParams();
  const { services, loading: serviceLoading } = useServicesContext();

  const service = services.find((service) => service.serviceId === serviceId);

  return {
    service,
  };
};
