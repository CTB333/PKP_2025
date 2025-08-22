import React from "react";

import { Page } from "../components";
import { Button, Container, Stack, Typography } from "@mui/material";
import {
  FeedbackBasicInfo,
  FeedbackQuestions,
  FeedbackRole,
  FeedbackStepper,
  FeedbackThankYou,
} from "./components";
import { useFeedbackPage } from "../../hooks";

export const FeedbackPage = () => {
  const {
    rootStep,
    loading,
    disableNextButton,
    onNextButton,
    onBackButton,
    onSkipButton,
    toHome,
  } = useFeedbackPage();

  return (
    <Page scrollable>
      <Stack flex={1}>
        <Container maxWidth={"xl"}>
          <FeedbackStepper />
        </Container>
        <Container
          maxWidth={"xl"}
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Container
            maxWidth={"md"}
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Stack flex={1} alignItems={"center"} justifyContent={"center"}>
              {rootStep === 0 && <FeedbackBasicInfo />}
              {rootStep === 1 && <FeedbackRole />}
              {rootStep === 2 && <FeedbackQuestions />}
              {rootStep === 3 && <FeedbackThankYou />}
            </Stack>

            <Stack
              direction={"row"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Stack>
                {rootStep !== 0 && (
                  <Button variant="outlined" onClick={onBackButton}>
                    <Typography textTransform={"capitalize"} variant="h5">
                      Back
                    </Typography>
                  </Button>
                )}
              </Stack>

              {rootStep !== 3 && (
                <Stack direction={"row"} spacing={2}>
                  {rootStep > 1 && (
                    <Button variant="outlined" onClick={onSkipButton}>
                      <Typography textTransform={"capitalize"} variant="h5">
                        Skip
                      </Typography>
                    </Button>
                  )}
                  <Button
                    disabled={loading || disableNextButton()}
                    variant="contained"
                    onClick={onNextButton}
                  >
                    <Typography textTransform={"capitalize"} variant="h5">
                      Next
                    </Typography>
                  </Button>
                </Stack>
              )}

              {rootStep === 3 && (
                <Stack>
                  <Button
                    disabled={disableNextButton()}
                    variant="contained"
                    onClick={toHome}
                  >
                    <Typography textTransform={"none"} variant="h5">
                      Return to Home
                    </Typography>
                  </Button>
                </Stack>
              )}
            </Stack>
          </Container>
        </Container>
      </Stack>
    </Page>
  );
};
