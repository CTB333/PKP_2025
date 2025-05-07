import React from "react";
import { IEventDate } from "../../interfaces";
import { BasicCardContainer } from "./";
import { CardContent, Stack, Typography } from "@mui/material";

type EventDateCardProps = {
  date: IEventDate;
  expanded?: boolean;
  onPress?: () => void;
};

export const EventDateCard = ({
  date,
  expanded,
  onPress,
}: EventDateCardProps) => {
  return (
    <BasicCardContainer width={expanded ? "100%" : undefined} onPress={onPress}>
      <CardContent>
        <Stack direction={"row"}>
          <Stack width={"100%"}>
            <Stack
              justifyContent={"space-between"}
              direction={"row"}
              alignItems={"center"}
            >
              <Typography className="font-bold" variant="h6">
                Start Time:{" "}
              </Typography>
              <Typography variant="h6" className="font-normal">
                {new Date(date.start).toLocaleString()}
              </Typography>
            </Stack>
            <Stack
              justifyContent={"space-between"}
              direction={"row"}
              alignItems={"center"}
            >
              <Typography className="font-bold" variant="h6">
                End Time:{" "}
              </Typography>
              <Typography variant="h6" className="font-normal">
                {new Date(date.end).toLocaleString()}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </CardContent>
    </BasicCardContainer>
  );
};
