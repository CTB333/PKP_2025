import React from "react";
import { Stack, Typography, useTheme } from "@mui/material";
import { DetailTooltip } from "./DetailTooltip";

type DetailInfoItemProps = {
  label: string;
  tooltip?: string;
  value: string;
};

export const DetailInfoItem = ({
  label,
  tooltip,
  value,
}: DetailInfoItemProps) => {
  const theme = useTheme();
  return (
    <Stack flex={1}>
      <Stack direction={"row"} spacing={1} alignItems={"center"}>
        {tooltip && <DetailTooltip tooltip={tooltip} />}

        <Typography
          color={theme.palette.text.disabled}
          variant="h6"
          fontWeight={"normal"}
        >
          {label}
        </Typography>
      </Stack>

      <Typography fontWeight={"bold"} variant="h5">
        {value}
      </Typography>
    </Stack>
  );
};
