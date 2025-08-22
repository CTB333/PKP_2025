import {
  Box,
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
  const listItems = [
    {
      title: "Find the Right Fit",
      text: "Quickly connect with events or vendors that match your goals — no more endless searching.",
    },
    {
      title: "Stay in Control",
      text: "Organizers set the tone by choosing who gets access, ensuring smooth and stress-free planning.",
    },
    {
      title: "Get Paid, Stress-Free",
      text: "Integrated payments make booking and transactions simple, so you can focus on growing your event or business.",
    },
    {
      title: "Insights That Matter",
      text: "Track performance with built-in analytics to see what’s working and where to grow next.",
    },
  ];

  return (
    <Stack
      justifyContent={"center"}
      alignItems={"center"}
      sx={{ height: "100%" }}
    >
      <Stack mb={6} width={{ lg: "80%", xs: "100%" }}>
        <Stack justifyContent={"center"} alignItems={"center"} width={"100%"}>
          <Typography
            textAlign={"center"}
            className="font-bold"
            variant="h4"
            mb={1}
          >
            The Story Behind Pokopala
          </Typography>
          <Typography textAlign={"center"} variant="h6" mb={3}>
            A Family Vision, Years in the Making
          </Typography>
        </Stack>
        <Box
          component="iframe"
          src="https://www.youtube.com/embed/azo6Kwt-k44"
          width="100%"
          height="400px"
          sx={{ border: "none", borderRadius: "8px" }}
        />
      </Stack>

      <Stack direction={{ md: "row", xs: "column" }}>
        <Stack
          width={{ md: "50%", xs: "100%" }}
          alignItems={"center"}
          justifyContent={"start"}
        >
          <Typography textAlign={"center"} className="font-bold" variant="h4">
            How Pokopala Stands Out
          </Typography>
          <Typography
            textAlign={"center"}
            mt={2}
            variant="h5"
            className="font-bold"
          >
            Simplifying Events, Empowering Growth
          </Typography>
          <List dense>
            {listItems.map((item) => (
              <ListItem key={item.title}>
                <ListItemText
                  primary={
                    <Typography className="font-bold" variant="h6">
                      {item.title}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="body1">{item.text}</Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Stack>

        <Stack
          width={{ md: "50%", xs: "100%" }}
          alignItems={"center"}
          justifyContent={"start"}
        >
          <Typography textAlign={"center"} className="font-bold" variant="h4">
            Our Journey
          </Typography>
          <Typography
            textAlign={"center"}
            mt={2}
            mb={2}
            variant="h5"
            className="font-bold"
          >
            Built With Vision, Driven by Community
          </Typography>
          <Stack spacing={2}>
            <Typography variant="body1">
              Pokopala began with a simple spark — an idea shared by my father
              that pushed me to learn how to code and, eventually, study
              software engineering at RIT. Over six years and countless
              iterations, we've grown into the platform you'll see today.
            </Typography>
            <Typography>
              But this isn't just about us. Pokopala was built for organizers
              and vendors who deserve better tools — tools that are affordable,
              intuitive, and designed with your needs in mind. This is more than
              an app; it's a movement to reshape how events and vendors connect.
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
