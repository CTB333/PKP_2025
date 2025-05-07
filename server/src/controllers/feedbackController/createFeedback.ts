import FeedbackDB from "../../db/feedbackDb";
import { IFeedback } from "../../interfaces/feedback";
import { Feedback } from "../../models/feedbackModel";
import TryCatch from "../../utils/TryCatch";
import UniqueId from "../../utils/UniqueId";
import FeedbackValidation from "../../validation/feedbackValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { feedback: IFeedback }) => void;

const createFeedback = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { comment } = FeedbackValidation.createFeedback(rawData);
          const { userId } = await UserValidation.mustBeAuth(rawData, session);

          const feedback = new Feedback({
            feedbackId: UniqueId(),
            userId,
            comment,
            createdOn: new Date().getTime(),
          });

          await FeedbackDB.createFeedback(feedback, session);

          onSuccess({ feedback });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default createFeedback;
