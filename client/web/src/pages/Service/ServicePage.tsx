import React from "react";
import { Page } from "../components";
import { ServiceProvider } from "../../providers";
import { useServicePage } from "../../hooks";
import { LoadingPage } from "../LoadingPage";
import {
  ServiceEvents,
  ServiceImage,
  ServiceOrganizer,
  ServiceTitleDesc,
} from "./components";
import { padding } from "../../utility";
import { BackHeader } from "../../components";

export const ServicePage = () => {
  const { service } = useServicePage();

  if (!service) return <LoadingPage />;

  return (
    <ServiceProvider service={service}>
      <Page scrollable stackProps={{ spacing: 6, ...padding({ ph: 4 }) }}>
        <BackHeader />

        <ServiceImage />

        <ServiceTitleDesc />

        <ServiceEvents />

        <ServiceOrganizer />
      </Page>
    </ServiceProvider>
  );
};
