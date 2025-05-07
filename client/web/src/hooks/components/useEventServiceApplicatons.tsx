import { useState } from "react";
import {
  useServicesContext,
  useUsersContext,
  useEventContext,
} from "../../providers";
import { useGetUserById } from "../utils";
import { EnlistableStatus, IEnlistableService } from "../../interfaces";

export const useEventServiceApplicatons = () => {
  const { services: allServices } = useServicesContext();
  const { users } = useUsersContext();
  const { event } = useEventContext();
  const getUserById = useGetUserById({ users });

  const [showServices, setShowServices] = useState<"All" | EnlistableStatus>(
    "All"
  );

  const filterEnlistable = (service: IEnlistableService) => {
    if (showServices === "All") return true;

    return service.status === showServices;
  };

  const vendorIds = event.vendors
    .filter(filterEnlistable)
    .map((vendor) => vendor.serviceId);
  const services = allServices.filter((service) =>
    vendorIds.includes(service.serviceId)
  );

  return {
    services,
    showServices,
    vendorIds,
    event,

    setShowServices,
    getUserById,
  };
};
