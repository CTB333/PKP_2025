import { Stepper, Step, StepLabel, Typography } from "@mui/material";
import React from "react";

type HomeStepperProps = {
  step: number;
  setStep: (v: number) => void;
};

export const HomeStepper = ({ step, setStep }: HomeStepperProps) => {
  return (
    <Stepper activeStep={step} alternativeLabel>
      <Step>
        <StepLabel
          sx={{ cursor: "pointer" }}
          onClick={() => step > 0 && setStep(0)}
        >
          <Typography>Welcome</Typography>
        </StepLabel>
      </Step>
      <Step>
        <StepLabel
          sx={{ cursor: "pointer" }}
          onClick={() => step > 0 && setStep(1)}
        >
          <Typography>Features & Story</Typography>
        </StepLabel>
      </Step>
      <Step>
        <StepLabel
          sx={{ cursor: "pointer" }}
          onClick={() => step > 1 && setStep(2)}
        >
          <Typography>Get Involved</Typography>
        </StepLabel>
      </Step>
    </Stepper>
  );
};
