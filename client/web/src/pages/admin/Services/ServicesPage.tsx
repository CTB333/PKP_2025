import React from "react";
import { useAdminServicesPage } from "../../../hooks";
import { LoadingPage } from "../../";
import { Stack } from "@mui/material";
import { ServiceRows } from "../../../components";
import { DashboardPage } from "../components";

export const ServicesPage = () => {
  const { services, users, loading, toService } = useAdminServicesPage();

  if (loading) return <LoadingPage />;

  return (
    <DashboardPage>
      <Stack flex={1} position={"relative"} width={"100%"} height={"100%"}>
        <ServiceRows users={users} services={services} onPress={toService} />
      </Stack>
    </DashboardPage>
  );
};
