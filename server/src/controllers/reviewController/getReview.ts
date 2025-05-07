import ReviewDB from "../../db/reviewDb";
import UserDB from "../../db/userDb";
import { IAuthorReview } from "../../interfaces/reviews";
import TryCatch from "../../utils/TryCatch";
import ReviewValidation from "../../validation/reviewValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { review: IAuthorReview }) => void;

const getReview = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { reviewId } = ReviewValidation.reviewId(rawData);

          const review = await ReviewDB.findByIdError(reviewId, session);
          const author = (
            await UserDB.findByIdError(review.authorId, session)
          ).toUser();

          onSuccess({ review: review.toAuthorReview(author) });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getReview;
