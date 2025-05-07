import { Chip, Stack, Typography } from "@mui/material";
import { useEventContext } from "../../../providers";
import { EventHeader } from ".";
import { BorderStack } from "../../../components";

export const EventTitle = () => {
  const { event } = useEventContext();
  return (
    <BorderStack
      stackProps={{
        spacing: 2,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <EventHeader title={event.title} margin={0} />
      <Stack
        spacing={2}
        maxWidth={"60%"}
        useFlexGap
        gap={1}
        flexWrap={"wrap"}
        direction={"row"}
        justifyContent={"center"}
        alignItems={"center"}
      >
        {event.vendorCategories.map((cat) => (
          <Chip key={cat} label={cat} variant="outlined" />
        ))}
      </Stack>
      <Typography textAlign={"center"} variant="body1">
        {event.desc}
      </Typography>
    </BorderStack>
  );
};
