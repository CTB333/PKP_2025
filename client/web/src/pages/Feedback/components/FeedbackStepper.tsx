import { Stack, useTheme } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import { Stepper } from "../../../components";
import { useFeedbackContext } from "../../../providers";

export const FeedbackStepper = () => {
  const { rootStep, loading, setRootStep } = useFeedbackContext();
  return (
    <Stack alignItems={"center"} sx={{ width: "100%" }}>
      <Stack direction={"row"} spacing={0} sx={{ width: "75%" }}>
        <Stepper
          steps={[
            {
              title: "Basic info",
              stepValue: 0,
            },
            {
              title: "Your role",
              stepValue: 1,
            },
            {
              title: "Your experience",
              stepValue: 2,
            },
            {
              title: "Finished!",
              stepValue: 3,
            },
          ]}
          activeStep={rootStep}
          onActiveStep={setRootStep}
        />
        <Stack alignItems={"center"} justifyContent={"center"}>
          <SaveIcon
            sx={{ opacity: loading ? 1 : 0 }}
            fontSize="large"
            color={"disabled"}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};
