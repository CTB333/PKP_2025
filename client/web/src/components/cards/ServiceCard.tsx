import React from "react";
import { IService, IUser } from "../../interfaces";
import { BasicCard } from "./";

type ServiceCardProps = {
  service: IService;
  user?: IUser;

  onPress?: () => void;
  onIconPress?: () => void;
};

export const ServiceCard = ({
  service,
  user,
  onPress,
  onIconPress,
}: ServiceCardProps) => {
  return (
    <BasicCard
      title={service.title}
      desc={service.desc}
      image={service.uriCrop ?? service.uri}
      user={user}
      onPress={onPress}
      onIconPress={onIconPress}
    />
  );
};
