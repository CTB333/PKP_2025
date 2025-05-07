import { Stack, StackProps, useTheme } from "@mui/material";
import React, { PropsWithChildren } from "react";

type BorderStackProps = {
  dark?: boolean;
  elevated?: boolean;
  stackProps?: StackProps;
};

export const BorderStack = ({
  dark = false,
  elevated = true,
  stackProps,
  children,
}: PropsWithChildren<BorderStackProps>) => {
  const theme = useTheme();
  const sx = stackProps?.sx ?? {};
  return (
    <Stack
      {...stackProps}
      sx={{
        boxShadow: elevated ? 1 : 0,
        p: 4,
        ...sx,
      }}
      border={1}
      borderColor={dark ? theme.palette.grey["600"] : theme.palette.grey["200"]}
      borderRadius={theme.shape.borderRadius}
    >
      {children}
    </Stack>
  );
};
