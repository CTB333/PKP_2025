import { Button, Container, Stack, Typography } from "@mui/material";
import React from "react";

type GetInvolvedContentProps = {
  onPress: () => void;
};

export const GetInvolvedContent = ({ onPress }: GetInvolvedContentProps) => {
  return (
    <Container maxWidth={"md"}>
      <Stack alignItems={"center"}>
        <Typography textAlign={"center"} className="font-bold" variant="h4">
          Shape the Future of Pokopala
        </Typography>
        <Typography
          textAlign={"center"}
          mt={1}
          mb={2}
          className="font-bold"
          variant="h5"
        >
          Your Feedback Matters
        </Typography>
        <Typography mb={4} className="text-center" variant="body1">
          We believe the best ideas come from the people who use them. Help us
          make Pokopala even better! Share your thoughts, suggest features, and
          tell us how we can better meet your needs. Together, we can create an
          app that truly revolutionizes the way events and vendors connect.
        </Typography>
        <Button onClick={onPress} variant="contained">
          <Typography variant="h5">Share Your Feedback</Typography>
        </Button>
      </Stack>
    </Container>
  );
};
