import React from "react";
import { BasicCardContainer } from "./BasicCardContainer";
import { IReview, IUser } from "../../interfaces";
import { UserCardHeader } from "../headers";
import { CardContent, Typography } from "@mui/material";

type ReviewCardProps = {
  review: IReview;
  user?: IUser;
  onPress?: () => void;
};

export const ReviewCard = ({ review, user, onPress }: ReviewCardProps) => {
  return (
    <BasicCardContainer>
      {user && <UserCardHeader user={user} onPress={onPress} />}
      <CardContent>
        <Typography fontWeight={"bold"} variant="h6">
          {review.title}
        </Typography>
        <Typography variant="body1">{review.desc}</Typography>
      </CardContent>
    </BasicCardContainer>
  );
};
