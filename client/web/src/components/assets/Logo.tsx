import { Stack } from "@mui/material";
import React from "react";
import { LogoImage } from "../../assets";

const Logo = () => {
  return (
    <Stack maxWidth={{ lg: 50 }}>
      <img
        style={{ width: "100%", height: "100%", maxWidth: 75, maxHeight: 75 }}
        src={LogoImage}
        alt="Pokopala-Logo"
      />
    </Stack>
  );
};

export default Logo;
