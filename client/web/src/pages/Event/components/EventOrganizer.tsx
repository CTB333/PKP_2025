import { Divider, Stack, Typography } from "@mui/material";
import React from "react";
import { BorderStack, EventCard, UserCard } from "../../../components";
import { useEventOrganizer } from "../../../hooks";

export const EventOrganizer = () => {
  const { organizer, organizerEvents, toEvent, toOrganizer } =
    useEventOrganizer();
  return organizer ? (
    <BorderStack
      stackProps={{
        alignItems: "start",
        spacing: 4,
      }}
    >
      <Stack width={"100%"} spacing={2}>
        <Stack spacing={1} width={"100%"}>
          <Typography className="font-bold" variant={"h4"}>
            More From:
          </Typography>
          <Divider sx={{ width: "100%" }} />
        </Stack>
        <UserCard user={organizer} onPress={toOrganizer} />
      </Stack>

      <Stack
        direction={"row"}
        justifyContent={organizerEvents.length > 4 ? undefined : "center"}
        spacing={4}
        width={"100%"}
        sx={{ overflowX: organizerEvents.length > 4 ? "scroll" : undefined }}
      >
        {organizerEvents.map((event) => (
          <EventCard
            event={event}
            user={organizer}
            key={event.eventId}
            onPress={() => toEvent(event.eventId)}
          />
        ))}
      </Stack>
    </BorderStack>
  ) : null;
};
