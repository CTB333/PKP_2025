import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { EventHeader } from ".";
import { padding } from "../../../utility";
import { useEventServiceApplicatons } from "../../../hooks";
import { BorderStack, ServiceCard } from "../../../components";
import { ALL_ENLISTABLE_STATUS, EnlistableStatus } from "../../../interfaces";

export const EventServiceApplications = () => {
  const {
    services,
    vendorIds,
    showServices,
    event,
    setShowServices,
    getUserById,
  } = useEventServiceApplicatons();
  return (
    <BorderStack
      stackProps={{
        spacing: 2,
      }}
    >
      <EventHeader
        small
        title="Applied Services"
        subTitle={`Services can apply until ${new Date(
          event.vendorAppOpenUntil
        ).toLocaleDateString()}`}
        subTitleIsLink={false}
      />

      <Stack
        flex={1}
        direction={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Stack flex={1}></Stack>
        <Stack flex={1} direction={"row"} justifyContent={"end"}>
          <FormControl sx={{ width: "50%" }}>
            <InputLabel id="application-type">Application Type</InputLabel>
            <Select
              labelId="application-type"
              label="Application Type"
              value={showServices}
              onChange={({ target: { value } }) =>
                setShowServices(value as "All" | EnlistableStatus)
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

      <Stack width={"100%"} {...padding({ ph: 4 })}>
        {services.length === 0 ? (
          <Stack
            width={"100%"}
            alignItems={"center"}
            justifyContent={"center"}
            pt={4}
            pb={8}
          >
            <Typography className="font-bold" variant="body1">
              {showServices === "All"
                ? "Event does not have any service applications"
                : `Event does not have any ${showServices.toLowerCase()} service applications`}
            </Typography>
          </Stack>
        ) : (
          <Stack
            direction={"row"}
            spacing={4}
            flex={1}
            justifyContent={services.length > 3 ? undefined : "center"}
            sx={{ overflowX: services.length > 3 ? "scroll" : "auto" }}
            pb={2}
          >
            {services
              .filter((service) => vendorIds.includes(service.serviceId))
              .map((service) => (
                <ServiceCard
                  key={service.serviceId}
                  service={service}
                  user={getUserById(service.organizerId)}
                />
              ))}
          </Stack>
        )}
      </Stack>
    </BorderStack>
  );
};
