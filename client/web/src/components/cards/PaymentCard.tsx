import React from "react";
import { IPayment, IUser } from "../../interfaces";
import { BasicCardContainer } from "./";
import { CardContent, Stack, Typography } from "@mui/material";
import { sxMaxLines } from "../../utility";

type PaymentCardProps = {
  payment: IPayment;
  buyer?: IUser;
  seller?: IUser;
  expanded?: boolean;

  onPress?: () => void;
};

export const PaymentCard = ({
  payment,
  buyer,
  seller,
  expanded,
  onPress,
}: PaymentCardProps) => {
  return (
    <BasicCardContainer
      width={expanded ? "100%" : undefined}
      hoverable={onPress !== undefined}
      onPress={onPress}
    >
      <CardContent>
        {buyer && (
          <Stack direction={"row"} justifyContent={"space-between"}>
            <Typography flex={1} textAlign={"start"}>
              From:
            </Typography>

            <Typography
              flex={1}
              textAlign={"end"}
              sx={{
                ...sxMaxLines(1),
              }}
              fontWeight={"bold"}
            >
              {buyer.userName}
            </Typography>
          </Stack>
        )}
        {seller && (
          <Stack direction={"row"} justifyContent={"space-between"}>
            <Typography flex={1} textAlign={"start"}>
              To:
            </Typography>

            <Typography
              flex={1}
              textAlign={"end"}
              sx={{
                ...sxMaxLines(1),
              }}
              fontWeight={"bold"}
            >
              {seller.userName}
            </Typography>
          </Stack>
        )}

        <Stack direction={"row"} justifyContent={"space-between"}>
          <Typography flex={1} textAlign={"start"}>
            Amount:
          </Typography>

          <Typography flex={1} textAlign={"end"} fontWeight={"bold"}>
            ${payment.total}
          </Typography>
        </Stack>

        <Stack direction={"row"} justifyContent={"space-between"}>
          <Typography flex={1} textAlign={"start"}>
            When:
          </Typography>

          <Typography flex={1} textAlign={"end"} fontWeight={"bold"}>
            {new Date(payment.createdOn).toLocaleDateString()}
          </Typography>
        </Stack>
      </CardContent>
    </BasicCardContainer>
  );
};
