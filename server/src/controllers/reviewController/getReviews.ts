import ReviewDB from "../../db/reviewDb";
import UserDB from "../../db/userDb";
import { IAuthorReview } from "../../interfaces/reviews";
import { Review } from "../../models/reviewModel";
import { User } from "../../models/userModel";
import TryCatch from "../../utils/TryCatch";
import ReviewValidation from "../../validation/reviewValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { reviews: IAuthorReview[] }) => void;

const getReviews = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { authorId, subjectId, eventId, serviceId } =
            ReviewValidation.getReviews(rawData);

          let reviews: Review[] = [];
          let uniqueUserIds: string[] = [];
          let users: User[] = [];

          if (authorId) {
            reviews = await ReviewDB.findAuthorReviews(authorId, session);
          }

          if (subjectId) {
            reviews = await ReviewDB.findSubjectReviews(subjectId, session);
          }

          if (serviceId) {
            reviews = await ReviewDB.findServiceReviews(serviceId, session);
          }

          if (eventId) {
            reviews = await ReviewDB.findEventReviews(eventId, session);
          }

          uniqueUserIds = [
            ...new Set(reviews.map((rev) => rev.authorId)).values(),
          ];
          users = (await UserDB.findByIds(uniqueUserIds, session)).map((usr) =>
            usr.toUser()
          );

          onSuccess({
            reviews: reviews.map((review) =>
              review.toAuthorReview(
                users.find((usr) => review.authorId === usr.userId)!
              )
            ),
          });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getReviews;
