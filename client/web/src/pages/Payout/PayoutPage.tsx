import React from "react";
import { BackHeader, DetailBankAccount } from "../../components";
import { padding } from "../../utility";
import { Page } from "../components";
import { LoadingPage } from "../LoadingPage";
import { usePayoutPage } from "../../hooks";
import { PayoutHeader } from "./components";
import { Stack } from "@mui/material";

export const PayoutPage = () => {
  const { payout, user, toUser } = usePayoutPage();

  if (!payout || !user) return <LoadingPage />;

  return (
    <Page scrollable stackProps={{ ...padding({ ph: 4 }) }}>
      <BackHeader />

      <Stack spacing={2}>
        <PayoutHeader
          user={user}
          amount={payout.amount}
          onClick={toUser}
          createdOn={new Date(payout.createdOn)}
          tooltip={`Payout ID: ${payout.payoutId}`}
        />

        <DetailBankAccount bankAccount={payout.bankAccount} />
      </Stack>
    </Page>
  );
};
