import { BorderStack, DetailHeader, EventCard } from "../../../components";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { useServiceEvents } from "../../../hooks";
import { ALL_ENLISTABLE_STATUS, EnlistableStatus } from "../../../interfaces";
import { CONSTANTS } from "../../../constants";

export const ServiceEvents = () => {
  const { eventApplications, showEvents, setShowEvents, toEvent, getUserById } =
    useServiceEvents();

  return (
    <BorderStack stackProps={{ spacing: 2 }}>
      <DetailHeader small title="Sent Applications" />

      <Stack direction={"row"} justifyContent={"space-between"}>
        <Stack flex={1} />
        <Stack flex={1} direction={"row"} justifyContent={"end"}>
          <FormControl sx={{ width: "50%" }}>
            <InputLabel id="application-type">Application Type</InputLabel>
            <Select
              labelId="application-type"
              label="Application Type"
              value={showEvents}
              onChange={({ target: { value } }) =>
                setShowEvents(value as "All" | EnlistableStatus)
              }
            >
              <MenuItem value={"All"}>All</MenuItem>
              {ALL_ENLISTABLE_STATUS.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Stack>

      {eventApplications.length > 0 ? (
        <Stack
          direction={"row"}
          spacing={4}
          pb={2}
          justifyContent={eventApplications.length > 3 ? undefined : "center"}
          sx={{ overflowX: eventApplications.length > 3 ? "scroll" : "auto" }}
        >
          {eventApplications.map((event) => (
            <EventCard
              user={getUserById(event.organizerId)}
              key={event.eventId}
              event={event}
              onPress={() => toEvent(event.eventId)}
            />
          ))}
        </Stack>
      ) : (
        <Stack
          minHeight={CONSTANTS.card.width}
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Typography className="font-bold" variant="body1">
            {showEvents === "All"
              ? "Service has not applied to any events"
              : `Service does not have any ${showEvents.toLowerCase()} applications`}
          </Typography>
        </Stack>
      )}
    </BorderStack>
  );
};
