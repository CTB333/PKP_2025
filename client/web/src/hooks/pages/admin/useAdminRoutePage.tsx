import { useLocation, useNavigate } from "react-router";
import { useAdminStore, useRouteStore } from "../../../stores";
import { useAdminRefresh, useTimeoutEffect } from "../../utils";
import { toString } from "../../../utility";
import { useEffect } from "react";

export const useAdminRoutePage = () => {
  const admin = useAdminStore((state) => state.admin);
  const { routes, addRoute } = useRouteStore();
  const navigate = useNavigate();
  const location = useLocation();

  useAdminRefresh();

  useEffect(() => {
    addRouteToStack();
  }, [location.pathname]);

  useTimeoutEffect(
    () => {
      navigateTo();
    },
    [toString(admin)],
    500
  );

  const addRouteToStack = () => {
    if (routes.length > 0 && routes[routes.length - 1] === location.pathname)
      return;

    addRoute(location.pathname);
  };

  const navigateTo = () => {
    if (!admin) {
      navigate("/admin/login");
      return;
    }

    for (let i = 0; i < routes.length; i++) {
      let index = routes.length - 1 - i;
      if (routes[index] === "/admin/login") continue;

      navigate(routes[index]);
      return;
    }
  };
};
