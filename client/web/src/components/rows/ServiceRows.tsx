import React from "react";
import { useGetUserById } from "../../hooks";
import { ServiceCard } from "../cards";
import { CardRows } from "./";
import { IService, IUser } from "../../interfaces";

type ServiceRowsProps = {
  services: IService[];
  users: IUser[];
  absolute?: boolean;
  onPress?: (service: IService) => void;
};

export const ServiceRows = ({
  services,
  users,
  absolute,
  onPress,
}: ServiceRowsProps) => {
  const getUser = useGetUserById({
    users,
  });

  return (
    <CardRows
      absolute={absolute}
      data={services}
      mapRow={(service) => (
        <ServiceCard
          key={service.serviceId}
          user={getUser(service.organizerId)}
          service={service}
          onPress={() => onPress && onPress(service)}
        />
      )}
    />
  );
};
