import React from "react";
import { BaseModal, BaseModalProps } from "./BaseModal";
import { ModalHeader } from "../headers";
import { Autocomplete, Stack, TextField } from "@mui/material";

type SearchLocationModalProps = BaseModalProps & {};

export const SearchLocationModal = ({
  isOpen,
  close,
}: SearchLocationModalProps) => {
  return (
    <BaseModal isOpen={isOpen} close={close}>
      <Stack spacing={2}>
        <ModalHeader title={"Search By Location"} />

        <Autocomplete
          options={[]}
          renderInput={(params) => (
            <TextField {...params} label={"Street Address"} />
          )}
        />
      </Stack>
    </BaseModal>
  );
};
