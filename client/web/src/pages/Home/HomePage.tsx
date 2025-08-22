import { Box, Container, Stack, useTheme } from "@mui/material";
import { useHomePage } from "../../hooks";
import { HomeProvider } from "../../providers";
import {
  HomeStepper,
  WelcomStep,
  StoryAndFeaturesStep,
  GetInvolvedStep,
} from "./components";
import { padding } from "../../utility";
import { Page } from "../components";

export const HomePage = () => {
  const theme = useTheme();
  const { step, nextStep, setStep, toFeedback } = useHomePage();

  return (
    <HomeProvider>
      <Page scrollable>
        <Stack flex={1} alignItems={"center"} justifyContent={"center"}>
          <Container
            maxWidth={"xl"}
            sx={{
              [theme.breakpoints.down("md")]: {
                ...padding({ pv: 4 }),
              },
            }}
          >
            {step !== 0 && (
              <Stack alignItems={"center"} sx={{ width: "100%" }}>
                <Box sx={{ width: "75%" }}>
                  <HomeStepper step={step} setStep={setStep} />
                </Box>
              </Stack>
            )}

            {step === 0 && <WelcomStep onPress={nextStep} />}

            {step === 1 && <StoryAndFeaturesStep onPress={nextStep} />}

            {step === 2 && <GetInvolvedStep onNext={toFeedback} />}
          </Container>
        </Stack>
      </Page>
    </HomeProvider>
  );
};
