import {
  Button,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";

type StoryAndFeaturesStepProps = {
  onPress: () => void;
};

export const StoryAndFeaturesStep = ({
  onPress,
}: StoryAndFeaturesStepProps) => {
  return (
    <Stack justifyContent={"center"} sx={{ height: "100%" }}>
      <Stack direction={{ md: "row", xs: "column" }}>
        <Stack
          width={{ md: "50%", xs: "100%" }}
          alignItems={"center"}
          justifyContent={"start"}
        >
          <Typography textAlign={"center"} className="font-bold" variant="h4">
            Key Features of Pokopala
          </Typography>
          <Typography
            textAlign={"center"}
            mt={2}
            variant="h5"
            className="font-bold"
          >
            Empowering Events and Vendors Alike
          </Typography>
          <List>
            <ListItem>
              <ListItemText
                primary={
                  <Typography className="font-bold" variant="h6">
                    Discover Opportunities:
                  </Typography>
                }
                secondary={
                  <Typography variant="body1">
                    Vendors can easily find events that align with their
                    offerings, opening doors to endless possibilities.
                  </Typography>
                }
              />
            </ListItem>

            <ListItem>
              <ListItemText
                primary={
                  <Typography className="font-bold" variant="h6">
                    Effortless Management:
                  </Typography>
                }
                secondary={
                  <Typography variant="body1">
                    Event organizers have complete control over which services
                    and vendors gain access to their events, ensuring a seamless
                    planning experience.
                  </Typography>
                }
              />
            </ListItem>

            <ListItem>
              <ListItemText
                primary={
                  <Typography className="font-bold" variant="h6">
                    Simplified Payments:
                  </Typography>
                }
                secondary={
                  <Typography variant="body1">
                    Manage transactions effortlessly with our built-in payment
                    gateway, designed to streamline financial workflows for your
                    events.
                  </Typography>
                }
              />
            </ListItem>
          </List>
        </Stack>

        <Stack
          width={{ md: "50%", xs: "100%" }}
          alignItems={"center"}
          justifyContent={"start"}
        >
          <Typography textAlign={"center"} className="font-bold" variant="h4">
            The Story Behind Pokopala
          </Typography>
          <Typography
            textAlign={"center"}
            mt={2}
            mb={2}
            variant="h5"
            className="font-bold"
          >
            A Family Vision, Years in the Making
          </Typography>
          <Stack spacing={2}>
            <Typography variant="body1">
              Pokopala is more than just an app—it began as a spark of
              inspiration from my father. Over the past five years, this idea
              has evolved through countless iterations, becoming a tool designed
              to truly transform event-vendor relationships.
            </Typography>
            <Typography>
              For me, this app has been life-changing. It was the catalyst for
              my passion for software development and the driving force behind
              my decision to pursue a career in this field. Pokopala is not just
              our family's project; it's our legacy, and we're excited to share
              it with you.
            </Typography>
          </Stack>
        </Stack>
      </Stack>

      <Stack mt={4} alignItems={"center"}>
        <Button onClick={onPress} variant="contained">
          <Typography variant="h5">Join the Journey</Typography>
        </Button>
      </Stack>
    </Stack>
  );
};
