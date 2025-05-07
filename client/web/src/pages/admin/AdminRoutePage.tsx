import React from "react";
import { Outlet } from "react-router";
import { useAdminRoutePage } from "../../hooks";

export const AdminRoutePage = () => {
  useAdminRoutePage();
  return <Outlet />;
};
