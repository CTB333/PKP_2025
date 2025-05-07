import { EventRows } from "../EventRows";
import { IEvent, IUser } from "../../../interfaces";
import { ExtendedRows } from "./ExtendedRows";

type EventRowsExtendedProps = {
  events: IEvent[];
  users: IUser[];
  emptyString?: string;
  onPress?: (event: IEvent) => void;
};

export const EventRowsExtended = ({
  events,
  users,
  emptyString = "No events found",
  onPress,
}: EventRowsExtendedProps) => {
  return (
    <ExtendedRows showEmpty={events.length === 0} emptyString={emptyString}>
      <EventRows
        absolute={false}
        users={users}
        events={events}
        onPress={onPress}
      />
    </ExtendedRows>
  );
};
