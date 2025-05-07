import React from "react";
import { IService, IUser } from "../../../interfaces";
import { ServiceRows } from "../ServiceRows";
import { ExtendedRows } from "./ExtendedRows";

type ServiceRowsExtendedProps = {
  services: IService[];
  users: IUser[];
  emptyString?: string;
  onPress?: (service: IService) => void;
};

export const ServiceRowsExtended = ({
  services,
  users,
  emptyString = "No services found.",
  onPress,
}: ServiceRowsExtendedProps) => {
  return (
    <ExtendedRows showEmpty={services.length === 0} emptyString={emptyString}>
      <ServiceRows
        absolute={false}
        users={users}
        services={services}
        onPress={onPress}
      />
    </ExtendedRows>
  );
};
