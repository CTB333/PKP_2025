import { IEvent, IUser } from "../../interfaces";
import { useGetUserById } from "../../hooks";
import { EventCard } from "../cards";
import { CardRows } from ".";
import { useEffect } from "react";
import { logData } from "../../utility";

type EventRowsProps = {
  events: IEvent[];
  users: IUser[];
  absolute?: boolean;
  onPress?: (event: IEvent) => void;
};

export const EventRows = ({
  events,
  users,
  absolute,
  onPress,
}: EventRowsProps) => {
  const getUser = useGetUserById({
    users,
  });

  return (
    <CardRows
      data={events}
      absolute={absolute}
      mapRow={(event) => (
        <EventCard
          key={event.eventId}
          user={getUser(event.organizerId)}
          event={event}
          onPress={() => onPress && onPress(event)}
        />
      )}
    />
  );
};
