import React from "react";
import { DashboardPage } from "../components";
import { Stack } from "@mui/material";
import { useAdminPaymentsPage } from "../../../hooks";
import { LoadingPage } from "../../";
import { PaymentRows } from "../../../components";

export const PaymentsPage = () => {
  const { users, payments, loading, toPayment } = useAdminPaymentsPage();

  if (loading) return <LoadingPage />;

  return (
    <DashboardPage>
      <Stack flex={1} position={"relative"} width={"100%"} height={"100%"}>
        <PaymentRows users={users} payments={payments} onPress={toPayment} />
      </Stack>
    </DashboardPage>
  );
};
