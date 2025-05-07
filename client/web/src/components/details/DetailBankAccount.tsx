import React from "react";
import { IBankAccount } from "../../interfaces";
import { Stack } from "@mui/material";
import { DetailInfoItem } from "./DetailInfoItem";
import { TextUtils } from "../../utility";

type DetailBankAccountProps = {
  bankAccount: IBankAccount;
};

export const DetailBankAccount = ({ bankAccount }: DetailBankAccountProps) => {
  return (
    <Stack>
      <Stack direction={"row"}>
        <DetailInfoItem
          tooltip={`Account ID: ${bankAccount.bankAccountId}`}
          label={"Account name"}
          value={TextUtils.capitalizeWords(bankAccount.name)}
        />
      </Stack>
      <Stack direction={"row"}>
        <DetailInfoItem label={"Account country"} value={bankAccount.country} />
        <DetailInfoItem
          label={"Account currency"}
          value={bankAccount.currency.toUpperCase()}
        />
      </Stack>
      <Stack direction={"row"}>
        <DetailInfoItem label={"Routing #"} value={bankAccount.routingNumber} />
        <DetailInfoItem
          label={"Account #"}
          value={`********${bankAccount.last4}`}
        />
      </Stack>
    </Stack>
  );
};
