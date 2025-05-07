import { Stack } from "@mui/material";
import React from "react";
import { useIsOpen } from "../../../hooks";
import { GetInvolvedContent, GetInvolvedForm } from ".";

type GetInvolvedStepProps = {
  onReset: () => void;
};

export const GetInvolvedStep = ({ onReset }: GetInvolvedStepProps) => {
  const [showForm, setShowForm] = useIsOpen();

  return (
    <Stack flex={1} justifyContent={"center"} sx={{ height: "100%" }}>
      {!showForm ? (
        <GetInvolvedContent onPress={setShowForm.toggle} />
      ) : (
        <GetInvolvedForm onReset={onReset} />
      )}
    </Stack>
  );
};
