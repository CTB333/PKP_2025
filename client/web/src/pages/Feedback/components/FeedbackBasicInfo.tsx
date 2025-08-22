import {
  Checkbox,
  TextField,
  Stack,
  FormControlLabel,
  Typography,
} from "@mui/material";
import { useFeedbackContext } from "../../../providers";
import { FeedbackStep } from "./FeedbackStep";

export const FeedbackBasicInfo = () => {
  const {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    email,
    setEmail,
    sendEmail,
    toggleSendEmail,
  } = useFeedbackContext();

  return (
    <FeedbackStep
      title="Basic Info"
      subtitle="Tell us a little about yourself so we can keep you in the loop as
          Pokopala grows."
    >
      <Stack spacing={2}>
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
          spacing={4}
        >
          <TextField
            fullWidth
            label="First Name"
            value={firstName}
            onChange={({ target: { value } }) => setFirstName(value)}
          />
          <TextField
            fullWidth
            label="Last Name"
            value={lastName}
            onChange={({ target: { value } }) => setLastName(value)}
          />
        </Stack>
        <TextField
          label="Email"
          value={email}
          onChange={({ target: { value } }) => setEmail(value)}
        />
        <FormControlLabel
          sx={{ width: "100%" }}
          onChange={toggleSendEmail}
          label={
            <Typography className="font-normal" variant="h6">
              Email me when Pokopala releases on the app store and google play
              store
            </Typography>
          }
          control={<Checkbox checked={sendEmail} />}
        />
      </Stack>
    </FeedbackStep>
  );
};
