import React from "react";
import { Page } from "../components";
import { Stack, Typography } from "@mui/material";
import { usePaymentPage } from "../../hooks";
import { LoadingPage } from "../LoadingPage";
import { padding } from "../../utility";
import { BackHeader, DetailTooltip } from "../../components";
import { PaymentProvider } from "../../providers";
import { PaymentInfo, PaymentRelatedRecords } from "./components";

export const PaymentPage = () => {
  const { payment, event, isDeposit, isVendorPayment } = usePaymentPage();

  if (!payment) return <LoadingPage />;

  return (
    <PaymentProvider
      value={{
        payment,
        isDeposit,
        isVendorPayment,
      }}
    >
      <Page scrollable stackProps={{ ...padding({ ph: 4 }) }}>
        <BackHeader />

        <Stack spacing={1}>
          <Typography fontWeight={"bold"} variant="h4">
            Payment for {event?.title ?? "..."}
          </Typography>
          <Stack>
            <DetailTooltip
              tooltip={`${
                isDeposit ? `1/2` : event?.vendorsMustPayDeposit ? "2/2" : "1/1"
              } payments needed to be apart of event`}
            >
              <Typography
                color="textSecondary"
                fontWeight={"bold"}
                variant="h5"
                sx={{
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                Vendor {isDeposit ? "deposit" : "fee"}
              </Typography>
            </DetailTooltip>
          </Stack>
        </Stack>

        <PaymentInfo />

        <PaymentRelatedRecords />
      </Page>
    </PaymentProvider>
  );
};
