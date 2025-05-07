import {
  BorderStack,
  DetailHeader,
  EventCard,
  ServiceCard,
} from "../../../components";
import { Stack } from "@mui/material";
import { usePaymentRelatedRecords } from "../../../hooks";
import { CONSTANTS } from "../../../constants";
import { LoadingPage } from "../../LoadingPage";

export const PaymentRelatedRecords = () => {
  const { event, eventOrganizer, serviceOrganizer, service, toEvent } =
    usePaymentRelatedRecords();

  return (
    <BorderStack
      stackProps={{
        direction: "row",
        alignItems: "start",
        justifyContent: "space-evenly",
        spacing: 4,
      }}
    >
      <Stack flex={1} spacing={2}>
        <DetailHeader
          small
          title="Event"
          subTitle="Seller"
          subTitleIsLink={false}
        />
        <Stack
          minHeight={CONSTANTS.containerMinHeight}
          alignItems={"center"}
          justifyContent={"center"}
        >
          {event ? (
            <EventCard
              onPress={() => toEvent(event)}
              user={eventOrganizer}
              event={event}
            />
          ) : (
            <LoadingPage />
          )}
        </Stack>
      </Stack>
      <Stack flex={1} spacing={2}>
        <DetailHeader
          small
          title="Service"
          subTitle="Buyer"
          subTitleIsLink={false}
        />
        <Stack
          minHeight={CONSTANTS.containerMinHeight}
          alignItems={"center"}
          justifyContent={"center"}
        >
          {service ? (
            <ServiceCard user={serviceOrganizer} service={service} />
          ) : (
            <LoadingPage />
          )}
        </Stack>
      </Stack>
    </BorderStack>
  );
};
