import { Chip, Stack, Typography } from "@mui/material";
import { DetailHeader } from "../../../components/details";
import { useServiceContext } from "../../../providers";
import { BorderStack } from "../../../components";

export const ServiceTitleDesc = () => {
  const { service } = useServiceContext();
  return (
    <BorderStack
      stackProps={{
        spacing: 2,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <DetailHeader title={service.title} margin={0} />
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
        {service.categories.map((cat) => (
          <Chip key={cat} label={cat} variant="outlined" />
        ))}
      </Stack>
      <Typography textAlign={"center"} variant="body1">
        {service.desc}
      </Typography>
    </BorderStack>
  );
};
