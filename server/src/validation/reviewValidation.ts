import { Rating, ReviewType } from "../interfaces/reviews";
import NumberValidation from "./numberValidation";
import StringValidation from "./stringValidation";

const isReviewType = (data: any) => {
  if (!Object.values(ReviewType).includes(data))
    throw new Error(`Invalid review type supplied`);
  return data as ReviewType;
};

const isRating = (data: any) => {
  if (!NumberValidation.isNumber(data))
    throw new Error(`Invalid rating type supplied`);
  if ((data as number) > 5 || (data as number) < 0)
    throw new Error(`Rating must be a number 0 - 5`);
  return data as Rating;
};

const createReview = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.authorId))
    throw new Error(`Missing review author id`);
  if (StringValidation.isEmptyOrNull(data?.subjectId))
    throw new Error(`Missing review subject id`);
  if (StringValidation.isEmptyOrNull(data?.title))
    throw new Error(`Missing review title`);
  if (StringValidation.isEmptyOrNull(data?.desc))
    throw new Error(`Missing review description`);

  return {
    authorId: data.authorId as string,
    subjectId: data.subjectId as string,
    title: data.title as string,
    desc: data.desc as string,
    rating: isRating(data.rating),
    type: isReviewType(data.type),
  };
};

const getReviews = (data: any) => {
  if (
    StringValidation.isEmpty(data?.authorId) &&
    StringValidation.isEmpty(data?.subjectId) &&
    StringValidation.isEmpty(data?.eventId) &&
    StringValidation.isEmpty(data?.serviceId)
  )
    throw new Error(`Invalid input`);

  return {
    authorId: data.authorId as string | undefined,
    subjectId: data.subjectId as string | undefined,
    eventId: data.eventId as string | undefined,
    serviceId: data.serviceId as string | undefined,
  };
};

const reviewId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.reviewId))
    throw new Error(`Missing review id`);

  return {
    reviewId: data.reviewId as string,
  };
};

const ReviewValidation = {
  createReview,
  getReviews,
  reviewId,
};

export default ReviewValidation;
