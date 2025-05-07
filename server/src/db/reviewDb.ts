import { MongoDoc, Session } from "../interfaces/mongo";
import ReviewModel, {
  Review,
  ReviewEventModel,
  ReviewServiceModel,
} from "../models/reviewModel";

const findById = async (reviewId: string, session: Session = null) => {
  const review = await ReviewModel.findOne({ reviewId }).session(session);
  if (!review) return undefined;
  return review as MongoDoc<Review>;
};

const findByIdError = async (reviewId: string, session: Session = null) => {
  const review = await findById(reviewId, session);
  if (review) return review;
  throw new Error(`Review could not be found`);
};

const findAll = async (session: Session = null) => {
  const reviews = await ReviewModel.find().session(session);
  return reviews as MongoDoc<Review>[];
};

const findSubjectReviews = async (
  subjectId: string,
  session: Session = null
) => {
  const reviews = await ReviewModel.find({ subjectId }).session(session);
  return reviews as MongoDoc<Review>[];
};

const findAuthorReviews = async (authorId: string, session: Session = null) => {
  const reviews = await ReviewModel.find({ authorId }).session(session);
  return reviews as MongoDoc<Review>[];
};

const findEventReviews = async (eventId: string, session: Session = null) => {
  const reviews = await ReviewEventModel.find({ eventId }).session(session);
  return reviews as MongoDoc<Review>[];
};

const findServiceReviews = async (
  serviceId: string,
  session: Session = null
) => {
  const reviews = await ReviewServiceModel.find({ serviceId }).session(session);
  return reviews as MongoDoc<Review>[];
};

const createReview = async (data: Review, session: Session = null) => {
  const review = (await ReviewModel.create([data], { session }))[0];
  return review;
};

const ReviewDB = {
  findById,
  findByIdError,
  findAll,
  findSubjectReviews,
  findAuthorReviews,
  findEventReviews,
  findServiceReviews,
  createReview,
};

export default ReviewDB;
