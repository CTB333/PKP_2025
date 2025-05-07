import { Info } from "@mui/icons-material";
import {
  Stack,
  Tooltip,
  TooltipProps,
  Typography,
  useTheme,
  Zoom,
} from "@mui/material";
import React, { ReactNode } from "react";

type DetailTooltipProps = {
  tooltip: string;
  placement?: TooltipProps["placement"];
  children?: ReactNode;
  sx?: TooltipProps["sx"];
};

export const DetailTooltip = ({
  tooltip,
  children,
  placement = "left-end",
  sx = {},
}: DetailTooltipProps) => {
  const theme = useTheme();
  return (
    <Tooltip
      arrow
      title={<Typography variant="body1">{tooltip}</Typography>}
      slotProps={{
        tooltip: {
          sx: {
            maxWidth: "none",
          },
        },
      }}
      slots={{
        transition: Zoom,
      }}
      placement={placement}
    >
      <Stack sx={sx}>
        {children ? (
          children
        ) : (
          <Info
            sx={{ cursor: "pointer", color: theme.palette.text.disabled }}
          />
        )}
      </Stack>
    </Tooltip>
  );
};
