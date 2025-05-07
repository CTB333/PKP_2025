import { Stack } from "@mui/material";
import React from "react";
import { DetailInfoItem } from "../../../components";
import { PaymentStatus } from "../../../interfaces";
import { usePaymentContext } from "../../../providers";
import moment from "moment";

export const PaymentInfo = () => {
  const { payment } = usePaymentContext();

  const createdOn = moment(payment.createdOn);

  return (
    <Stack spacing={2} pl={2}>
      <Stack flex={1} direction={"row"}>
        <DetailInfoItem
          label="Total amount"
          value={`$${payment.total.toFixed(2)}`}
        />
        <DetailInfoItem label="Price" value={`$${payment.price.toFixed(2)}`} />
      </Stack>
      <Stack flex={1} direction={"row"}>
        <DetailInfoItem
          tooltip={`Processing Id: ${payment.processingId}`}
          label={`Processing fee`}
          value={`$${payment.processingFee.toFixed(2)}`}
        />
        <DetailInfoItem
          label="Application fee"
          value={`$${payment.applicationFee.toFixed(2)}`}
        />
      </Stack>
      <Stack flex={1} direction={"row"}>
        <DetailInfoItem
          label={`Created on`}
          value={`${createdOn.format("MM")}/${createdOn.format(
            "DD"
          )}/${createdOn.format("YY")} ${createdOn.format("LT")}`}
        />
        <DetailInfoItem label={`Payment Id`} value={payment.paymentId} />
      </Stack>
      <Stack flex={1} direction={"row"}>
        <DetailInfoItem
          tooltip={
            payment.status === PaymentStatus.Refunded
              ? `Refund Id: ${payment.refundId}`
              : undefined
          }
          label={`Status`}
          value={`${payment.status}`}
        />
        {payment.status === PaymentStatus.Paid && (
          <DetailInfoItem
            label="Collection status"
            value={`${payment.collected ? "Collected" : "Waiting"}`}
          />
        )}
      </Stack>
    </Stack>
  );
};
