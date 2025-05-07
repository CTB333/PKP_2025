import { PropsWithChildren } from "react";
import { Page } from "../../components";

export const DashboardPage = ({ children }: PropsWithChildren<{}>) => {
  return <Page>{children}</Page>;
};
