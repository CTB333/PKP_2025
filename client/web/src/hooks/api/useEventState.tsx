import { useEffect, useState } from "react";
import { IEvent } from "../../interfaces";
import { useLoadingError } from "../utils";
import { useApi } from "./useApi";

export type EventStateType = {
  events: IEvent[];
  loading: boolean;

  getEvents: () => void;
};

export const useEventState = (): EventStateType => {
  const [events, setEvents] = useState<IEvent[]>([]);

  const [loadingState, errorState] = useLoadingError();

  const { postGetAllEvents } = useApi();

  useEffect(() => {
    getEvents();
  }, []);

  const getEvents = () => {
    loadingState.startLoad();

    postGetAllEvents((response) => {
      loadingState.endLoad();

      if (response.err || !response.data)
        return errorState.setErr(response.err ?? "Internal Server Error");

      setEvents(response.data.events);
    });
  };

  return {
    events,
    loading: loadingState.loading,

    getEvents,
  };
};
