import { useState } from "react";
import { useHomeStepStore } from "../../stores";
import { useNavigate } from "react-router";

export const useHomePage = () => {
  const navigate = useNavigate();

  const { step, setStep } = useHomeStepStore();

  const nextStep = () => {
    if (step === 2) return;
    setStep(step + 1);
  };

  const prevStep = () => {
    if (step === 0) return;
    setStep(step - 1);
  };

  const firstStep = () => {
    setStep(0);
  };

  const toFeedback = () => {
    navigate("/feedback");
    setStep(0);
  };

  return {
    step,
    nextStep,
    prevStep,
    firstStep,
    setStep,
    toFeedback,
  };
};
