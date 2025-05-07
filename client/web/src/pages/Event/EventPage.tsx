import { Page } from "../components";
import { useEventPage } from "../../hooks";
import { LoadingPage } from "../";
import { Stack } from "@mui/material";
import { padding } from "../../utility";
import {
  EventDates,
  EventImage,
  EventOrganizer,
  EventPayments,
  EventServiceApplications,
  EventServiceDesc,
  EventTitle,
} from "./components";
import { EventProvider } from "../../providers";
import { BackHeader, BorderStack } from "../../components";

export const EventPage = () => {
  const { event, organizer, loading, pageRef, reload } = useEventPage();

  if (loading || !event) return <LoadingPage />;

  return (
    <EventProvider event={event}>
      <Page
        ref={pageRef}
        scrollable
        stackProps={{ spacing: 6, ...padding({ ph: 4 }) }}
      >
        <BackHeader />

        <EventImage />

        <EventTitle />

        <BorderStack
          stackProps={{
            direction: "row",
            alignItems: "start",
            justifyContent: "space-evenly",
            spacing: 4,
          }}
        >
          <EventServiceDesc />

          <EventDates />
        </BorderStack>

        <EventServiceApplications />

        {event.vendorsMustPay && <EventPayments />}

        <EventOrganizer />

        <Stack height={250} />
      </Page>
    </EventProvider>
  );
};
