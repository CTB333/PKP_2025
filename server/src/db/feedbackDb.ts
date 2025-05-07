import { MongoDoc, Session } from "../interfaces/mongo";
import { Feedback, FeedbackModel } from "../models/feedbackModel";

const findById = async (feedbackId: string, session: Session = null) => {
  const feedback = await FeedbackModel.findOne({ feedbackId }).session(session);
  if (!feedback) return undefined;
  return feedback as MongoDoc<Feedback>;
};

const findByIdError = async (feedbackId: string, session: Session = null) => {
  const feedback = await findById(feedbackId, session);
  if (!feedback) throw new Error(`Feedback could not be found`);
  return feedback;
};

const findAll = async (session: Session = null) => {
  return (await FeedbackModel.find({}).session(
    session
  )) as MongoDoc<Feedback>[];
};

const createFeedback = async (feedback: Feedback, session: Session = null) => {
  await FeedbackModel.create([feedback], { session });
};

const FeedbackDB = {
  findById,
  findByIdError,
  findAll,
  createFeedback,
};

export default FeedbackDB;
