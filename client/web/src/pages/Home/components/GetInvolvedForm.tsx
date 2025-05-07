import {
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import { useHomeContext } from "../../../providers";
import { useIsOpen } from "../../../hooks";
import { GetInvolvedModal, LoadingModal } from "../../../components";

type GetInvolvedFormProps = {
  onReset: () => void;
};

export const GetInvolvedForm = ({ onReset }: GetInvolvedFormProps) => {
  const { form, setForm, loading, submit } = useHomeContext();
  const [showModal, setShowModal] = useIsOpen();

  return (
    <Container maxWidth={"md"} sx={{ height: "100%" }}>
      <Stack pt={4} spacing={4} sx={{ width: "100%" }} alignItems={"center"}>
        <Typography className="font-bold" variant="h4">
          Share Your Ideas
        </Typography>

        <Stack spacing={2} alignItems={"center"} sx={{ width: "100%" }}>
          <TextField
            value={form.name}
            onChange={({ target: { value } }) => setForm.setName(value)}
            fullWidth
            label="Name"
            variant="outlined"
          />
          <TextField
            value={form.email}
            onChange={({ target: { value } }) => setForm.setEmail(value)}
            fullWidth
            label="Email"
            variant="outlined"
          />
          <TextField
            value={form.idea}
            onChange={({ target: { value } }) => setForm.setIdea(value)}
            fullWidth
            multiline
            minRows={4}
            maxRows={10}
            label="Ideas for the future"
            variant="outlined"
          />
          <FormControlLabel
            sx={{ width: "100%" }}
            onChange={setForm.toggleSendEmail}
            label={
              <Typography className="font-normal" variant="h6">
                Email me when Pokopala releases on the app store and google play
                store
              </Typography>
            }
            control={<Checkbox checked={form.sendEmail} />}
          />
        </Stack>
        <Button onClick={() => submit(setShowModal.open)} variant={"contained"}>
          <Typography variant="h5">Share</Typography>
        </Button>
      </Stack>

      <GetInvolvedModal
        isOpen={showModal}
        close={() => {
          setShowModal.close();
          onReset();
        }}
      />

      <LoadingModal isOpen={loading} />
    </Container>
  );
};
