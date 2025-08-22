import { Stack } from "@mui/material";
import React from "react";
import { LogoImage } from "../../assets";

const Logo = () => {
  return (
    <Stack width={"50px"} height={"50px"}>
      <img
        style={{ width: "100%", height: "100%" }}
        src={LogoImage}
        alt="Pokopala-Logo"
      />
    </Stack>
  );
};

export default Logo;
