import { Stack, Typography } from "@mui/material";
import React from "react";
import { EventHeader } from ".";
import { useEventContext } from "../../../providers";

export const EventServiceDesc = () => {
  const { event } = useEventContext();
  return (
    <Stack flex={1} alignItems={"center"} justifyContent={"center"} spacing={1}>
      <EventHeader small title="Service Description" />

      <Typography textAlign={"center"} variant="body1">
        {event.vendorDesc}
      </Typography>
    </Stack>
  );
};
