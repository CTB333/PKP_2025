import StringValidation from "./stringValidation";
import UserValidation from "./userValidation";

const feedbackId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.feedbackId))
    throw new Error(`Missing feedback id`);
  return {
    feedbackId: data.feedbackId as string,
  };
};

const createFeedback = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.comment))
    throw new Error(`Missing feedback comment`);

  return {
    comment: data.comment as string,
  };
};

const FeedbackValidation = {
  createFeedback,
  feedbackId,
};

export default FeedbackValidation;
