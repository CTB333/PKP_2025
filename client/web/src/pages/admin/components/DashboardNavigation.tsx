import { Button, Stack, useTheme } from "@mui/material";
import { DashboardNavigationItem, ReloadButton } from "./";
import { useDashboardNavigation } from "../../../hooks";

export const DashboardNavigation = () => {
  const theme = useTheme();

  const {
    activeEvents,
    activeServices,
    activeUsers,
    activePayments,
    activePayouts,
    activeAdmin,

    handleClick,
    refreshState,
  } = useDashboardNavigation();

  return (
    <Stack
      flex={1}
      width={"100%"}
      borderRight={2}
      borderColor={theme.palette.divider}
    >
      <DashboardNavigationItem
        active={activeEvents}
        text="Events"
        onPress={handleClick("events")}
      />
      <DashboardNavigationItem
        active={activeServices}
        text="Services"
        onPress={handleClick("services")}
      />
      <DashboardNavigationItem
        active={activeUsers}
        text="Users"
        onPress={handleClick("users")}
      />
      <DashboardNavigationItem
        active={activeAdmin}
        text="Admin"
        onPress={handleClick("admin")}
      />
      <DashboardNavigationItem
        active={activePayouts}
        text="Payouts"
        onPress={handleClick("payouts")}
      />
      <DashboardNavigationItem
        active={activePayments}
        text="Payments"
        onPress={handleClick("payments")}
      />
      <Stack flex={1} justifyContent={"end"} pb={4}>
        <ReloadButton
          loading={refreshState.loading}
          reload={refreshState.refresh}
        />
      </Stack>
    </Stack>
  );
};
