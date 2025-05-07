import { CircularProgress, Stack } from "@mui/material";
import React from "react";

export const LoadingPage = () => {
  return (
    <Stack
      width={"100%"}
      height={"100%"}
      alignItems={"center"}
      justifyContent={"center"}
    >
      <CircularProgress color="primary" />
    </Stack>
  );
};
