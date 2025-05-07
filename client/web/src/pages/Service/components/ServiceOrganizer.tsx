import { Divider, Stack, Typography } from "@mui/material";
import { BorderStack, ServiceCard, UserCard } from "../../../components";
import { useServiceOrganizer } from "../../../hooks";
import { CONSTANTS } from "../../../constants";

export const ServiceOrganizer = () => {
  const { organizer, organizerServices, toService, toOrganizer } =
    useServiceOrganizer();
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
        minHeight={CONSTANTS.card.width}
        justifyContent={organizerServices.length > 4 ? undefined : "center"}
        spacing={4}
        width={"100%"}
        sx={{ overflowX: organizerServices.length > 4 ? "scroll" : undefined }}
      >
        {organizerServices.map((service) => (
          <ServiceCard
            service={service}
            user={organizer}
            key={service.serviceId}
            onPress={() => toService(service.serviceId)}
          />
        ))}
      </Stack>
    </BorderStack>
  ) : null;
};
