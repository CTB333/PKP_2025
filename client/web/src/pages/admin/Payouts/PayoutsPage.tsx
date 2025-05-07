import React from "react";
import { DashboardPage } from "../components";
import { Stack } from "@mui/material";
import { PayoutRows } from "../../../components";
import { useAdminPayoutsPage } from "../../../hooks";
import { LoadingPage } from "../../";

export const PayoutsPage = () => {
  const { users, payouts, loading, toPayout } = useAdminPayoutsPage();

  if (loading) return <LoadingPage />;

  return (
    <DashboardPage>
      <Stack flex={1} position={"relative"} width={"100%"} height={"100%"}>
        <PayoutRows users={users} payouts={payouts} onPress={toPayout} />
      </Stack>
    </DashboardPage>
  );
};
