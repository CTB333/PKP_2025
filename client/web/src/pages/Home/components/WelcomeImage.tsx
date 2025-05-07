import React from "react";
import IphoneImage from "../../../assets/IphoneImage.png";
import { Stack } from "@mui/material";

export const WelcomeImage = () => {
  return (
    <Stack maxWidth={{ lg: "unset", xs: 400 }}>
      <img
        style={{ width: "100%", height: "100%" }}
        src={IphoneImage}
        alt="Pokopala-App"
      />
    </Stack>
  );
};
