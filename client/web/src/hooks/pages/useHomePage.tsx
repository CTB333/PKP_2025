import { useState } from "react";

export const useHomePage = () => {
  const [step, setStep] = useState(0);

  const nextStep = () => {
    if (step === 2) return;
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (step === 0) return;
    setStep((prev) => prev - 1);
  };

  const firstStep = () => {
    setStep(0);
  };

  return {
    step,
    nextStep,
    prevStep,
    firstStep,
    setStep,
  };
};
