import { Stack, useTheme } from "@mui/material";
import React from "react";

type DetailImageProps = {
  src: string;
  alt: string;
};

export const DetailImage = ({ src, alt }: DetailImageProps) => {
  const theme = useTheme();
  return (
    <Stack
      width={"100%"}
      minHeight={400}
      bgcolor={"green"}
      maxHeight={400}
      overflow={"hidden"}
      borderRadius={theme.shape.borderRadius}
    >
      <img
        height={"100%"}
        width={"100%"}
        style={{ objectFit: "cover", height: "100%", width: "100%" }}
        src={src}
        alt={alt}
      />
    </Stack>
  );
};
