import { Divider, Stack, Typography, useTheme } from "@mui/material";
import React from "react";

type DashboardNavigationItemProps = {
  text: string;
  active?: boolean;
  onPress?: () => void;
};

export const DashboardNavigationItem = ({
  text,
  active,
  onPress,
}: DashboardNavigationItemProps) => {
  const theme = useTheme();
  return (
    <Stack
      onClick={onPress}
      className={"group cursor-pointer"}
      sx={
        active
          ? {
              backgroundColor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
            }
          : { ":hover": { color: theme.palette.primary.main } }
      }
      pl={2}
      pr={2}
      width={"100%"}
    >
      <Stack pl={2} pr={2} pt={4} pb={4} width={"100%"}>
        <Typography
          className={active ? "font-bold" : "group-hover:font-semibold"}
          variant="h5"
        >
          {text}
        </Typography>
      </Stack>
      <Divider />
    </Stack>
  );
};
