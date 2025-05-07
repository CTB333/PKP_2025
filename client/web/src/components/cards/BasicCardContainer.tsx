import React, { PropsWithChildren } from "react";
import { CONSTANTS } from "../../constants";
import { Card } from "@mui/material";

type BasicCardContainerProps = {
  width?: number | string;
  hoverable?: boolean;
  onPress?: () => void;
};

export const BasicCardContainer = ({
  width: propWidth,
  hoverable,
  children,
  onPress,
}: PropsWithChildren<BasicCardContainerProps>) => {
  const width = propWidth ? propWidth : CONSTANTS.card.width;
  return (
    <Card
      onClick={onPress}
      className={
        hoverable || onPress
          ? "cursor-pointer hover:-translate-y-2 transition-transform"
          : ""
      }
      sx={{
        width,
        minWidth: width,
        maxWidth: width,
      }}
    >
      {children}
    </Card>
  );
};
