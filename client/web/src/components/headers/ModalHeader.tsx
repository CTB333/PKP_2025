import { Divider, Stack, Typography } from "@mui/material";
import React from "react";

type ModalHeaderProps = {
  title: string;
  divider?: boolean;
};

export const ModalHeader = ({ title, divider = true }: ModalHeaderProps) => {
  return (
    <Stack spacing={1}>
      <Stack alignItems={"center"} width={"100%"}>
        <Typography className="font-bold" variant="h5">
          {title}
        </Typography>
      </Stack>
      {divider && <Divider />}
    </Stack>
  );
};
