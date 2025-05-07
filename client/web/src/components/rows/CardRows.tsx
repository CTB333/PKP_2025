import { Stack } from "@mui/material";
import React from "react";

type CardRowsProps<T> = {
  data: T[];
  absolute?: boolean;
  mapRow: (dp: T, index: number, arr: T[]) => React.ReactNode;
};

export const CardRows = <T,>({
  data,
  absolute = true,
  mapRow,
}: CardRowsProps<T>) => {
  return (
    <Stack
      direction={"row"}
      spacing={4}
      useFlexGap
      flexWrap={"wrap"}
      alignItems={"center"}
      justifyContent={"center"}
    >
      {data.map(mapRow)}
    </Stack>
  );
};
