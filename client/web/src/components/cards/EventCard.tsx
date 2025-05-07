import React from "react";
import { IEvent, IUser } from "../../interfaces";
import { BasicCard } from "./";

type EventCardProps = {
  event: IEvent;
  user?: IUser;
  onPress?: () => void;
  onIconPress?: () => void;
};

export const EventCard = ({
  event,
  user,
  onPress,
  onIconPress,
}: EventCardProps) => {
  return (
    <BasicCard
      title={event.title}
      desc={event.desc}
      image={event.imageCrop ?? event.image}
      user={user}
      subtitle="Created On: xx/xx/xx"
      onPress={onPress}
      onIconPress={onIconPress}
    />
  );
};
