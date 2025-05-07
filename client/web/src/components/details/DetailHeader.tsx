import { Divider, Stack, Typography, useTheme } from "@mui/material";
import React, { PropsWithChildren } from "react";

export type DetailHeaderProps = {
  title: string;
  subTitle?: string;
  subTitleIsLink?: boolean;
  small?: boolean;
  divider?: boolean;
  margin?: number;
};

export const DetailHeader = ({
  title,
  subTitle,
  subTitleIsLink = true,
  small,
  children,
  divider = true,
  margin = 2,
}: PropsWithChildren<DetailHeaderProps>) => {
  const theme = useTheme();
  return (
    <Stack width={"100%"} spacing={1} pb={margin}>
      <Stack
        width={"100%"}
        alignItems={"center"}
        justifyContent={"center"}
        position={"relative"}
      >
        <Typography className="font-bold" variant={small ? "h4" : "h3"}>
          {title}
        </Typography>
        {subTitle && (
          <Typography
            className="font-normal"
            color={
              subTitleIsLink
                ? theme.palette.primary.main
                : theme.palette.text.secondary
            }
            variant="h6"
            sx={
              subTitleIsLink
                ? { textDecoration: "underline", cursor: "pointer" }
                : {}
            }
          >
            {subTitle}
          </Typography>
        )}

        {children}
      </Stack>
      {divider && <Divider sx={{ width: "100%" }} />}
    </Stack>
  );
};
