import React from "react";
import Stack from "@mui/material/Stack";
import { Outlet } from "react-router";
import { AppBar } from "@mui/material";
import { AppHeader } from "../components";

export const RootLayout = () => {
  return (
    <Stack sx={{ height: "100vh", maxHeight: "100vh", overflow: "hidden" }}>
      <AppBar>
        <AppHeader />
      </AppBar>
      <AppHeader hidden />
      <Stack flex={1}>
        <Outlet />
      </Stack>
    </Stack>
  );
};
