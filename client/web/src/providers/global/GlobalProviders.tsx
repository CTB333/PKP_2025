import React, { PropsWithChildren } from "react";
import { SnackBarProvider } from "./";

export const GlobalProviders = ({ children }: PropsWithChildren<{}>) => {
  return <SnackBarProvider>{children}</SnackBarProvider>;
};
