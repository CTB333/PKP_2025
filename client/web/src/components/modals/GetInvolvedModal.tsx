import React from "react";
import { BaseModalProps, BaseModal } from "./BaseModal";
import { Button, Link, Stack, Typography } from "@mui/material";
import { ModalHeader } from "../headers";

type GetInvolvedModalProps = BaseModalProps & {};

export const GetInvolvedModal = ({ isOpen, close }: GetInvolvedModalProps) => {
  return (
    <BaseModal isOpen={isOpen} close={close}>
      <Stack spacing={2}>
        <ModalHeader title="Thank You!" />

        <Stack spacing={1}>
          <Typography className="text-center" variant="body1">
            We've received your feedback and truly appreciate you taking the
            time to share your ideas with us. Your input helps us make Pokopala
            even better for everyone. Stay tuned as we continue to grow and
            improve!
          </Typography>
          <Typography className="text-center" variant="body1">
            In the meantime, feel free to share{" "}
            <Link href="/" className="font-bold">
              this link
            </Link>{" "}
            with others who might benefit from it. Together, we can build a
            stronger community of events and vendors!
          </Typography>
        </Stack>

        <Stack alignItems={"center"}>
          <Button onClick={close} variant="outlined">
            <Typography variant="h6">Close</Typography>
          </Button>
        </Stack>
      </Stack>
    </BaseModal>
  );
};
