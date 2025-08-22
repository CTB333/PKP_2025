import {
  Stepper as MUIStepper,
  Step,
  StepLabel,
  Typography,
} from "@mui/material";

type StepType = {
  title: string;
  stepValue: number;
  allowNavBeforeActivation?: boolean;
};

type StepperProps = {
  activeStep: number;
  steps: StepType[];
  onActiveStep: (active: number) => void;
};

export const Stepper = ({ steps, activeStep, onActiveStep }: StepperProps) => {
  return (
    <MUIStepper sx={{ width: "100%" }} activeStep={activeStep} alternativeLabel>
      {steps.map((currentStep) => (
        <Step key={currentStep.title}>
          <StepLabel
            sx={{
              cursor:
                currentStep.allowNavBeforeActivation ||
                activeStep > currentStep.stepValue
                  ? "pointer"
                  : "default",
            }}
            onClick={() =>
              currentStep.allowNavBeforeActivation ||
              activeStep >= currentStep.stepValue
                ? onActiveStep(currentStep.stepValue)
                : {}
            }
          >
            <Typography>{currentStep.title}</Typography>
          </StepLabel>
        </Step>
      ))}
    </MUIStepper>
  );
};
