import React from "react";
import { DashboardPage, ReloadButton } from "../components";
import { Stack } from "@mui/material";
import { useAdminsPage } from "../../../hooks";
import { LoadingPage } from "../../";
import { AdminRows } from "../../../components";

export const AdminsPage = () => {
  const { admins, loading, reload, toAdmin } = useAdminsPage();

  if (loading) return <LoadingPage />;

  return (
    <DashboardPage>
      <ReloadButton reload={reload} />

      <Stack flex={1} position={"relative"} width={"100%"} height={"100%"}>
        <AdminRows admins={admins} onPress={toAdmin} />
      </Stack>
    </DashboardPage>
  );
};
