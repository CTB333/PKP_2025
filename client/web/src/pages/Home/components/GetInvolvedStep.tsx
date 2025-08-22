import { Stack } from "@mui/material";
import { GetInvolvedContent } from ".";

type GetInvolvedStepProps = {
  onNext: () => void;
};

export const GetInvolvedStep = ({ onNext }: GetInvolvedStepProps) => {
  return (
    <Stack flex={1} justifyContent={"center"} sx={{ height: "100%" }}>
      <GetInvolvedContent onPress={onNext} />
    </Stack>
  );
};
