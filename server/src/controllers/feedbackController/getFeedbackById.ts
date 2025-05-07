import FeedbackDB from "../../db/feedbackDb";
import { IFeedback } from "../../interfaces/feedback";
import TryCatch from "../../utils/TryCatch";
import FeedbackValidation from "../../validation/feedbackValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { feedback: IFeedback }) => void;

const getFeedbackById = (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { feedbackId } = FeedbackValidation.feedbackId(rawData);

          const feedback = (
            await FeedbackDB.findByIdError(feedbackId, session)
          ).toFeedback();

          onSuccess({ feedback });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getFeedbackById;
