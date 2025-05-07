import {
  useServiceContext,
  useServicesContext,
  useUsersContext,
} from "../../providers";
import { useNavigate } from "react-router";

export const useServiceOrganizer = () => {
  const navigate = useNavigate();

  const { service } = useServiceContext();
  const { users } = useUsersContext();
  const { services } = useServicesContext();

  const organizer = users.find((user) => user.userId === service.organizerId);
  const organizerServices = services.filter((service) =>
    organizer?.services.includes(service.organizerId)
  );

  const toService = (serviceId: string) => () =>
    navigate(`/admin/services/${serviceId}`);

  const toOrganizer = () =>
    organizer && navigate(`/admin/users/${organizer.userId}`);

  return {
    organizer,
    organizerServices,

    toService,
    toOrganizer,
  };
};
