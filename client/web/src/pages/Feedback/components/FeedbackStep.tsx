import { Stack, Typography } from "@mui/material";
import React, { PropsWithChildren } from "react";

type FeedbackStepProps = {
  title: string;
  subtitle: string;
};

export const FeedbackStep = ({
  title,
  subtitle,
  children,
}: PropsWithChildren<FeedbackStepProps>) => {
  return (
    <Stack spacing={4}>
      <Stack alignItems={"center"} justifyContent={"center"}>
        <Typography variant="h6">{title}</Typography>
        <Typography
          sx={{ maxWidth: "75%" }}
          textAlign={"center"}
          variant="body1"
        >
          {subtitle}
        </Typography>
      </Stack>

      {children}
    </Stack>
  );
};
