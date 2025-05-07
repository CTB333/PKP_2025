import { Stack, Typography, useTheme } from "@mui/material";
import React, { PropsWithChildren } from "react";
import { CONSTANTS } from "../../../constants";

type ExtendedRowsProps = {
  emptyString: string;
  showEmpty: boolean;
};

export const ExtendedRows = ({
  showEmpty,
  emptyString,
  children,
}: PropsWithChildren<ExtendedRowsProps>) => {
  const theme = useTheme();
  return (
    <Stack width={"100%"} minHeight={CONSTANTS.card.width}>
      {showEmpty ? (
        <Stack flex={1} justifyContent={"center"} alignItems={"center"}>
          <Typography color={theme.palette.text.secondary} variant="body1">
            {emptyString}
          </Typography>
        </Stack>
      ) : (
        <Stack flex={1} position={"relative"} width={"100%"} height={"100%"}>
          {children}
        </Stack>
      )}
    </Stack>
  );
};
