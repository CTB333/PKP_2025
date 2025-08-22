import { useCallback } from "react";
import { useFeedbackContext } from "../../providers";
import { useNavigate } from "react-router";
import { useHomeStepStore } from "../../stores";

export const useFeedbackPage = () => {
  const navigate = useNavigate();
  const { setStep } = useHomeStepStore();

  const {
    loading,

    rootStep,
    showVendorElement,
    vendorStep,
    organizerStep,

    email,
    firstName,
    lastName,

    showOrganizerForm,
    showVendorForm,

    vendorSections,
    organizerSections,

    setRootStep,
    setShowVendorElement,
    setVendorStep,
    setOrganizerStep,
  } = useFeedbackContext();

  const isValidBasicInfo = useCallback(() => {
    if (firstName.length === 0) return false;
    if (lastName.length === 0) return false;
    if (email.length === 0) return false;
    return true;
  }, [firstName, lastName, email]);

  const disableNextButton = () => {
    if (rootStep === 0) return !isValidBasicInfo();

    if (rootStep === 1) return !(showOrganizerForm || showVendorForm);

    return false;
  };

  const onNextButton = () => {
    if (rootStep <= 1) {
      setRootStep((prev) => prev + 1);
    }

    if (rootStep === 2) onSkipButton();
  };

  const onBackButton = () => {
    if (rootStep === 1 || rootStep === 3) {
      setRootStep((prev) => prev - 1);
    }

    if (rootStep === 2) {
      const isVendorStepDone = showVendorForm && vendorStep === 0;
      const isOrganizerStepDone = showOrganizerForm && organizerStep === 0;

      // Step back through organizer
      if (showOrganizerForm && organizerStep !== 0)
        return setOrganizerStep((prev) => prev - 1);

      // Hide organizer form and show vendor form
      if (
        !showVendorElement &&
        showVendorForm &&
        showOrganizerForm &&
        organizerStep === 0
      )
        return setShowVendorElement(true);

      // Step back through vendor form
      if (showVendorForm && vendorStep !== 0)
        return setVendorStep((prev) => prev - 1);

      // When all steps are back stepped, step back on the root
      if (
        (isVendorStepDone && isOrganizerStepDone) ||
        (isVendorStepDone && !showOrganizerForm) ||
        (isOrganizerStepDone && !showVendorForm)
      )
        return setRootStep((prev) => prev - 1);
    }
  };

  const onSkipButton = () => {
    const isVendorStepDone =
      showVendorForm && vendorStep === vendorSections.length - 1;
    const isOrganizerStepDone =
      showOrganizerForm && organizerStep === organizerSections.length - 1;

    // Add vendor step
    if (showVendorForm && vendorStep < vendorSections.length - 1)
      return setVendorStep((prev) => prev + 1);

    // Hide vendor form and show organizer form
    if (
      isVendorStepDone &&
      showVendorElement &&
      showOrganizerForm &&
      organizerStep === 0
    )
      return setShowVendorElement(false);

    // Add organizer step
    if (showOrganizerForm && organizerStep < organizerSections.length - 1)
      return setOrganizerStep((prev) => prev + 1);

    // When all steps are traveled continue root step
    if (
      (isOrganizerStepDone && isVendorStepDone) ||
      (isVendorStepDone && !showOrganizerForm) ||
      (isOrganizerStepDone && !showVendorForm)
    )
      return setRootStep((prev) => prev + 1);
  };

  const toHome = () => {
    setStep(0);
    navigate("/home");
  };

  return {
    rootStep,
    loading,
    disableNextButton,
    onNextButton,
    onBackButton,
    onSkipButton,
    toHome,
  };
};
