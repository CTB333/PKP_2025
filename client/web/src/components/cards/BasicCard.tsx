import React from "react";
import { IUser } from "../../interfaces";
import { CardMedia, CardContent, Typography, CardActions } from "@mui/material";

import { UserCardHeader } from "../headers";
import { BasicCardContainer } from "./";
import { sxMaxLines } from "../../utility";

type BasicCardProps = {
  title: string;
  desc: string;
  image: string;

  subtitle?: string;
  user?: IUser;
  hoverable?: boolean;

  onPress?: () => void;
  onIconPress?: () => void;
};

export const BasicCard = ({
  title,
  desc,
  image,
  subtitle,
  user,
  hoverable = true,
  onPress,
  onIconPress,
}: BasicCardProps) => {
  return (
    <BasicCardContainer hoverable={hoverable} onPress={onPress}>
      {user && (
        <UserCardHeader user={user} subtitle={subtitle} onPress={onIconPress} />
      )}
      <CardMedia
        component="img"
        height={200}
        width={"100%"}
        image={image}
        sx={{ height: 200, maxHeight: 200, objectFit: "cover" }}
        alt="Paella dish"
      />
      <CardContent>
        <Typography
          sx={{ ...sxMaxLines(1) }}
          className="font-bold"
          variant="h6"
        >
          {title}
        </Typography>
        <Typography sx={{ ...sxMaxLines(2) }} variant="body1">
          {desc}
        </Typography>
      </CardContent>
      <CardActions></CardActions>
    </BasicCardContainer>
  );
};
