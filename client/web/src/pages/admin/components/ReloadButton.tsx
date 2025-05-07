import { Button, Stack } from "@mui/material";
import React from "react";

type ReloadButtonProps = {
  reload?: () => void;
  loading?: boolean;
};

export const ReloadButton = ({ loading, reload }: ReloadButtonProps) => {
  return (
    <Stack pl={4} pr={4}>
      <Button loading={loading} variant="contained" onClick={reload}>
        Reload
      </Button>
    </Stack>
  );
};
