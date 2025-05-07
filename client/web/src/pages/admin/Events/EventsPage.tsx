import { Stack } from "@mui/material";
import { useAdminEventsPage } from "../../../hooks";
import { LoadingPage } from "../../";
import {
  EventRows,
  FilterResultsHeader,
  SearchLocationModal,
} from "../../../components";
import { DashboardPage } from "../components";

export const EventsPage = () => {
  const {
    loading,
    events,
    users,
    filterComponentProps,
    searchLocationModalProps,
    toEvent,
  } = useAdminEventsPage();

  if (loading) return <LoadingPage />;

  return (
    <DashboardPage>
      <FilterResultsHeader {...filterComponentProps} />

      <Stack flex={1} position={"relative"} width={"100%"} height={"100%"}>
        <EventRows users={users} events={events} onPress={toEvent} />
      </Stack>

      <SearchLocationModal {...searchLocationModalProps} />
    </DashboardPage>
  );
};
