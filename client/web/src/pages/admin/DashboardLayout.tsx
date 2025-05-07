import { Stack } from "@mui/material";
import React from "react";
import { DashboardNavigation } from "./components";
import { Outlet } from "react-router";
import { useDataRefresh } from "../../providers";
import { LoadingPage } from "../LoadingPage";

export const DashboardLayout = () => {
  const { loading } = useDataRefresh();
  return (
    <Stack flex={1} direction={"row"}>
      <Stack width={"25%"} minWidth={175}>
        <DashboardNavigation />
      </Stack>
      <Stack width={"75%"} minWidth={400}>
        {loading ? <LoadingPage /> : <Outlet />}
      </Stack>
    </Stack>
  );
};
