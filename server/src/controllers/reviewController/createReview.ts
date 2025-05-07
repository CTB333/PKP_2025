import ReviewDB from "../../db/reviewDb";
import UserDB from "../../db/userDb";
import { IAuthorReview, IReview, ReviewType } from "../../interfaces/reviews";
import {
  Review,
  ReviewService,
  ReviewEvent,
  ReviewUser,
} from "../../models/reviewModel";
import TryCatch from "../../utils/TryCatch";
import UniqueId from "../../utils/UniqueId";
import EventValidation from "../../validation/eventValidation";
import ReviewValidation from "../../validation/reviewValidation";
import ServiceValidation from "../../validation/serviceValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { review: IAuthorReview }) => void;

const createReview = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { authorId, subjectId, title, desc, rating, type } =
            ReviewValidation.createReview(rawData);

          let reviewData: IReview = {
            reviewId: UniqueId(),
            authorId,
            subjectId,
            title,
            desc,
            rating,
            creationDate: new Date().getTime(),
            type,
          };
          let review: Review | undefined = undefined;

          if (reviewData.type === ReviewType.Service) {
            let { serviceId } = ServiceValidation.serviceId(rawData);
            review = new ReviewService({ ...reviewData, serviceId });
          }

          if (reviewData.type === ReviewType.Event) {
            let { eventId } = EventValidation.eventId(rawData);
            review = new ReviewEvent({ ...reviewData, eventId });
          }

          if (reviewData.type === ReviewType.User) {
            review = new ReviewUser(reviewData);
          }

          if (!review) throw new Error(`Internal error creating review`);

          const created = await ReviewDB.createReview(review, session);
          const author = (
            await UserDB.findByIdError(authorId, session)
          ).toUser();

          // Send notification to subjectId about a new review

          onSuccess({ review: created.toAuthorReview(author) });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default createReview;
