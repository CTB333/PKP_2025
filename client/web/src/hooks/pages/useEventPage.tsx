import { useEffect, useRef } from "react";
import { useEventsContext, useUsersContext } from "../../providers";
import { useParams } from "react-router";
import { PageHandle } from "../../pages/components";
import { toString } from "../../utility";

export const useEventPage = () => {
  const pageRef = useRef<PageHandle>(null);

  const { events, loading: eventsLoading, getEvents } = useEventsContext();
  const { users, getUsers } = useUsersContext();
  const { eventId } = useParams();

  const event = events.find((event) => event.eventId === eventId);
  const organizer = users.find((user) => user.userId === event?.organizerId);
  const loading = eventsLoading || !event;

  useEffect(() => {
    pageRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [eventId]);

  const reload = () => {
    getEvents();
    getUsers();
  };

  return {
    pageRef,
    event,
    organizer,
    loading,
    reload,
  };
};
