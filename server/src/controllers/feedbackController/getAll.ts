import FeedbackDB from "../../db/feedbackDb";
import { IFeedback } from "../../interfaces/feedback";
import TryCatch from "../../utils/TryCatch";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { feedback: IFeedback[] }) => void;

const getAll = async (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  await SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const feedback = (await FeedbackDB.findAll(session)).map((feedback) =>
            feedback.toFeedback()
          );
          onSuccess({ feedback });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getAll;
