import { useNavigate } from "react-router";
import { IEvent } from "../../../interfaces";
import { useEventsContext, useUsersContext } from "../../../providers";
import { useFilterResults, useSearchLocationModal } from "../../components";
import { isEventOver, logData, toStringAddress } from "../../../utility";
import { useGetUserById } from "../../utils";
import { useEffect } from "react";

export const useAdminEventsPage = () => {
  const navigate = useNavigate();

  const eventState = useEventsContext();
  const usersState = useUsersContext();

  const getUserById = useGetUserById({ users: usersState.users });

  let unFilteredEvents = eventState.events;

  const {
    addressText,
    foundAddress,
    componentProps: searchLocationModalProps,
    openModal,
  } = useSearchLocationModal();

  const { filteredData: events, filterComponentProps } = useFilterResults({
    data: unFilteredEvents,

    dateFilter: {
      filter: (event) => {
        return true; // State needed to use
      },
    },
    checkedFilter: {
      filter: (event, active) => {
        return active ? isEventOver(event) : true;
      },
    },
    locationFilter: {
      isActive: (prev) => addressText.trim().length > 0,
      onPress: openModal,
      filter: (event) => {
        if (addressText.trim().length === 0) return true;

        const eventAddress = toStringAddress(event.address);

        if (foundAddress) {
          const addressMatches =
            eventAddress.includes(foundAddress.street) ||
            eventAddress.includes(foundAddress.postal) ||
            eventAddress.includes(foundAddress.state) ||
            eventAddress.includes(foundAddress.city);

          return addressMatches;
        }

        return toStringAddress(event.address).includes(addressText.trim()); // State needed to use
      },
    },

    onFilterText: (text, event) => {
      let inEvent =
        event.title.includes(text) ||
        event.desc.includes(text) ||
        event.organizerId.includes(text) ||
        event.eventId.includes(text) ||
        toStringAddress(event.address).includes(text);

      if (inEvent) return true;

      let user = getUserById(event.organizerId);
      let inUserInfo = user?.userName.includes(text);

      if (inUserInfo) return true;

      return false;
    },
  });

  useEffect(() => {
    logData(`Events:`, events);
  }, [events.length]);

  const loading = eventState.loading || usersState.loading;

  const toEvent = (event: IEvent) => {
    navigate(`/admin/events/${event.eventId}`);
  };

  const reload = () => {
    eventState.getEvents();
    usersState.getUsers();
  };

  return {
    ...usersState,

    events,
    loading,

    filterComponentProps,
    searchLocationModalProps,

    toEvent,
    reload,
  };
};
