import { useNavigate } from "react-router";
import {
  useEventContext,
  useEventsContext,
  useUsersContext,
} from "../../providers";

export const useEventOrganizer = () => {
  const navigate = useNavigate();

  const { users } = useUsersContext();
  const { events } = useEventsContext();
  const { event } = useEventContext();

  const organizer = users.find((user) => user.userId === event.organizerId);

  const organizerEvents = events.filter(
    (ev) =>
      organizer?.events.includes(ev.eventId) && ev.eventId !== event.eventId
  );

  const toEvent = (eventId: string) => navigate(`/admin/events/${eventId}`);

  const toOrganizer = () =>
    organizer && navigate(`/admin/users/${organizer.userId}`);

  return {
    users,
    organizer,
    organizerEvents,

    toEvent,
    toOrganizer,
  };
};
