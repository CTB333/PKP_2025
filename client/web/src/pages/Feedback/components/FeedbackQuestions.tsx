import { useFeedbackContext } from "../../../providers";
import { Stack, Typography } from "@mui/material";
import { FeedbackMapQuestions } from "./FeedbackMapQuestions";

export const FeedbackQuestions = () => {
  const {
    showVendorElement,
    vendorSections,
    organizerSections,
    vendorStep,
    organizerStep,
  } = useFeedbackContext();

  return (
    <Stack spacing={4}>
      <Stack alignItems={"center"} justifyContent={"center"}>
        <Typography variant="h6">Share Your Experience</Typography>
        <Typography
          sx={{ maxWidth: "75%" }}
          textAlign={"center"}
          variant="body1"
        >
          We'd love to hear about your challenges and ideas. Answer as many
          questions as you like — you can always skip and come back later.
        </Typography>
      </Stack>

      <FeedbackMapQuestions
        sections={showVendorElement ? vendorSections : organizerSections}
        searchVendorSection={showVendorElement}
        step={showVendorElement ? vendorStep : organizerStep}
      />
    </Stack>
  );
};
