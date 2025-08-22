import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import { useFeedbackContext } from "../../../providers";
import { FeedbackStep } from "./FeedbackStep";
import { LoadingPage } from "../../LoadingPage";

export const FeedbackRole = () => {
  const {
    showOrganizerForm,
    showVendorForm,
    loading,
    setShowOrganizerForm,
    setShowVendorForm,
    setShowVendorElement,
  } = useFeedbackContext();

  return loading ? (
    <LoadingPage />
  ) : (
    <FeedbackStep
      title="Tell Us About You"
      subtitle="When it comes to events, which role best describes your experience?
          Choose the option that fits you best."
    >
      <Stack alignItems={"center"} justifyContent={"center"}>
        <FormControl>
          <RadioGroup
            value={
              showVendorForm && showOrganizerForm
                ? "Both"
                : showVendorForm
                ? "Vendor"
                : showOrganizerForm
                ? "Organizer"
                : ""
            }
            onChange={({ target: { value } }) => (
              setShowVendorForm(value === "Both" || value === "Vendor"),
              setShowOrganizerForm(value === "Both" || value === "Organizer"),
              setShowVendorElement(value === "Both" || value === "Vendor")
            )}
            name="event-role-radios"
          >
            <FormControlLabel
              value="Organizer"
              control={<Radio />}
              label="Organizer"
            />
            <FormControlLabel
              value="Vendor"
              control={<Radio />}
              label="Vendor"
            />
            <FormControlLabel value="Both" control={<Radio />} label="Both" />
          </RadioGroup>
        </FormControl>
      </Stack>
    </FeedbackStep>
  );
};
