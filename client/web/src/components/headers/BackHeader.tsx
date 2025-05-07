import { Button, Stack } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export const BackHeader = () => {
  const navigate = useNavigate();

  const back = () => navigate(-1);

  return (
    <Stack width={"100%"} alignItems={"start"}>
      <Button
        variant="text"
        color="primary"
        onClick={back}
        startIcon={<ArrowBackIcon />}
      >
        Go Back
      </Button>
    </Stack>
  );
};
