import { useNavigate } from "react-router";
import {
  useEventsContext,
  useServiceContext,
  useUsersContext,
} from "../../providers";
import { useState } from "react";
import { EnlistableStatus } from "../../interfaces";
import { useGetUserById } from "../utils";

export const useServiceEvents = () => {
  const navigate = useNavigate();

  const { service } = useServiceContext();
  const { events } = useEventsContext();
  const { users } = useUsersContext();

  const getUserById = useGetUserById({ users });

  const [showEvents, setShowEvents] = useState<"All" | EnlistableStatus>("All");

  const eventApplications = events.filter((event) => {
    let vendorStatus = event.vendors.find(
      (vendor) => vendor.serviceId === service.serviceId
    )?.status;
    if (vendorStatus) {
      if (showEvents === "All" || showEvents === vendorStatus) return true;
    }
    return false;
  });

  const toEvent = (eventId: string) => navigate(`/admin/events/${eventId}`);

  return {
    service,
    eventApplications,
    showEvents,
    setShowEvents,

    toEvent,
    getUserById,
  };
};
