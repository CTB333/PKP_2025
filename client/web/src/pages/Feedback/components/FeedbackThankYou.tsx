import React from "react";
import { FeedbackStep } from "./FeedbackStep";
import { useFeedbackContext } from "../../../providers";
import { LoadingPage } from "../../LoadingPage";

export const FeedbackThankYou = () => {
  const { loading } = useFeedbackContext();
  return loading ? (
    <LoadingPage />
  ) : (
    <FeedbackStep
      title="Thank you for Joining our Journey!"
      subtitle="Your feedback will help shape Pokopala into the most intuitive platform for organizers and vendors. This is just the beginning — and we're glad you're part of it!"
    />
  );
};
