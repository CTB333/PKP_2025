import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router";
import { useDataRefresh } from "../../providers";

type PathType =
  | "events"
  | "services"
  | "users"
  | "payments"
  | "payouts"
  | "admin";

export const useDashboardNavigation = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const refreshState = useDataRefresh();

  const eventsPath = "/admin/events";
  const servicesPath = "/admin/services";
  const usersPath = "/admin/users";
  const paymentsPath = "/admin/payments";
  const payoutsPath = "/admin/payouts";
  const adminsPath = "/admin/admins";

  const activeEvents = pathname.includes(eventsPath);
  const activeServices = pathname.includes(servicesPath);
  const activeUsers = pathname.includes(usersPath);
  const activePayments = pathname.includes(paymentsPath);
  const activePayouts = pathname.includes(payoutsPath);
  const activeAdmin = pathname.includes(adminsPath);

  const pathTypeToPath = (pathType: PathType) => {
    switch (pathType) {
      case "events":
        return eventsPath;
      case "users":
        return usersPath;
      case "services":
        return servicesPath;
      case "payments":
        return paymentsPath;
      case "payouts":
        return payoutsPath;
      case "admin":
        return adminsPath;
      default:
        return eventsPath;
    }
  };

  const handleClick = useCallback(
    (pathType: PathType) => () => {
      navigate(pathTypeToPath(pathType));
    },
    []
  );

  return {
    activeEvents,
    activeServices,
    activeUsers,
    activePayments,
    activePayouts,
    activeAdmin,

    handleClick,
    refreshState,
  };
};
