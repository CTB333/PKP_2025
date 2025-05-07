import { Stack } from "@mui/material";
import React from "react";
import { EventHeader } from ".";
import { useEventContext } from "../../../providers";
import { EventDateCard } from "../../../components";
import { padding } from "../../../utility";

export const EventDates = () => {
  const { event } = useEventContext();
  return (
    <Stack flex={1} spacing={2} alignItems={"center"} justifyContent={"center"}>
      <EventHeader small title="Event Dates" />

      <Stack width={"100%"} spacing={2} {...padding({ ph: 4 })}>
        {event.dates.map((date) => (
          <EventDateCard key={date.dateId} expanded date={date} />
        ))}
      </Stack>
    </Stack>
  );
};
