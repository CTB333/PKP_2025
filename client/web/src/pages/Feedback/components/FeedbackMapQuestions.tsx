import { Stack, Typography, TextField } from "@mui/material";
import React from "react";
import {
  FeedbackQuestionSection,
  useFeedbackContext,
} from "../../../providers";

type FeedbackMapQuestionsProps = {
  sections: FeedbackQuestionSection[];
  step: number;
  searchVendorSection: boolean;
};

export const FeedbackMapQuestions = ({
  sections,
  step,
  searchVendorSection,
}: FeedbackMapQuestionsProps) => {
  const { setAnswer } = useFeedbackContext();
  return (
    <Stack>
      {sections.map(
        (section, i, arr) =>
          i === step && (
            <Stack key={section.title} spacing={4}>
              <Stack>
                <Typography variant="h6">
                  {searchVendorSection ? "Vendor" : "Organizer"} -{" "}
                  {section.title}
                </Typography>
                <Typography variant="body1" className="font-bold">
                  {i + 1} of {arr.length}
                </Typography>
              </Stack>

              <Stack direction={"column"} spacing={2}>
                {section.questions.map((QA) => (
                  <TextField
                    key={QA.question}
                    value={QA.answer}
                    label={QA.question}
                    multiline
                    minRows={2}
                    maxRows={4}
                    onChange={({ target: { value } }) =>
                      setAnswer(
                        searchVendorSection,
                        section.title,
                        QA.question,
                        value
                      )
                    }
                  />
                ))}
              </Stack>
            </Stack>
          )
      )}
    </Stack>
  );
};
