import React from "react";
import { BasicCardContainer } from "./";
import { IPayout, IUser } from "../../interfaces";
import { UserCardHeader } from "../headers";
import { CardContent, Typography } from "@mui/material";

type PayoutCardProps = {
  payout: IPayout;
  user?: IUser;

  onPress?: () => void;
};

export const PayoutCard = ({ payout, user, onPress }: PayoutCardProps) => {
  return (
    <BasicCardContainer onPress={onPress}>
      {user && <UserCardHeader user={user} onPress={onPress} />}
      <CardContent>
        <Typography className="font-bold" variant="h6">
          Payout Amount: ${payout.amount.toFixed(2)}
        </Typography>
        <Typography variant="body1">
          Created On: {new Date(payout.createdOn).toLocaleDateString()}
        </Typography>
      </CardContent>
    </BasicCardContainer>
  );
};
