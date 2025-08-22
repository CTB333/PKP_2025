import { Stack, Typography, Button } from "@mui/material";
import { WelcomeImage } from "./WelcomeImage";
import React from "react";

type WelcomStepProps = {
  onPress: () => void;
};

export const WelcomStep = ({ onPress }: WelcomStepProps) => {
  return (
    <Stack direction={{ md: "row", xs: "column-reverse" }}>
      <Stack width={{ md: "50%" }} justifyContent={"center"}>
        <Stack alignItems={"center"}>
          <Stack alignItems={"center"}>
            <Typography variant="h4" className="font-normal">
              Welcome
            </Typography>
            <Typography variant="h6">to</Typography>
            <Typography variant="h2" className="font-bold">
              POKOPALA
            </Typography>
          </Stack>

          <Stack alignItems={"center"} mt={2} mb={2}>
            <Typography
              mb={1}
              className="font-bold"
              textAlign={"center"}
              variant="h6"
            >
              Revolutionizing the way events and vendors connect.
            </Typography>
            <Typography className="text-center" variant="h6">
              From discovering the perfect vendor for your event to unlocking
              new opportunities for your business, Pokopala makes it seamless,
              efficient, and exciting.
            </Typography>
          </Stack>
          <Button onClick={onPress} variant="contained">
            <Typography variant="h5">Tell me more</Typography>
          </Button>
        </Stack>
      </Stack>

      <Stack
        width={{ md: "50%" }}
        alignItems={"center"}
        justifyContent={"center"}
      >
        <WelcomeImage />
      </Stack>
    </Stack>
  );
};
