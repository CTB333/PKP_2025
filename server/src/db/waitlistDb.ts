import { MongoDoc, Session } from "../interfaces/mongo";
import { IWaitlist } from "../interfaces/waitlist";
import { Waitlist, WaitlistModel } from "../models/waitlistModel";

const findById = async (waitlistId: string, session: Session = null) => {
  const waitlist = await WaitlistModel.findOne({ waitlistId }).session(session);
  if (!waitlist) return undefined;
  return waitlist as MongoDoc<Waitlist>;
};

const findByIdError = async (waitlistId: string, session: Session = null) => {
  const waitlist = await findById(waitlistId, session);
  if (!waitlist) throw new Error(`Could not find waitlist`);
  return waitlist;
};

const findByEmail = async (email: string, session: Session = null) => {
  const waitlist = await WaitlistModel.findOne({ email }).session(session);
  if (!waitlist) return undefined;
  return waitlist as MongoDoc<Waitlist>;
};

const findByEmailError = async (email: string, session: Session = null) => {
  const waitlist = await findByEmail(email, session);
  if (!waitlist) throw new Error(`Could not find waitlist`);
  return waitlist;
};

const getAll = async (session: Session = null) => {
  return (await WaitlistModel.find({}).session(
    session
  )) as MongoDoc<Waitlist>[];
};

const createWaitlist = async (
  waitlistData: IWaitlist,
  session: Session = null
) => {
  const waitlist = new Waitlist(waitlistData);
  const mongoDoc = (await WaitlistModel.create([waitlist], { session }))[0];
  return mongoDoc as MongoDoc<Waitlist>;
};

const updateById = async (
  waitlistId: string,
  waitlistData: IWaitlist,
  session: Session = null
) => {
  await WaitlistModel.updateOne(
    { waitlistId: waitlistId },
    new Waitlist(waitlistData),
    session
  );
  return findByIdError(waitlistId, session);
};

const updateByEmail = async (
  email: string,
  waitlistData: IWaitlist,
  session: Session = null
) => {
  const oldDoc = await findByEmailError(email, session);
  const waitlist = new Waitlist(waitlistData);
  waitlist.waitlistId = oldDoc.waitlistId;
  const newDoc = await WaitlistModel.findOneAndUpdate(
    { email: email },
    waitlist,
    session
  );
  return newDoc as MongoDoc<Waitlist>;
};

const WaitlistDB = {
  findById,
  findByIdError,
  findByEmail,
  findByEmailError,
  getAll,
  createWaitlist,
  updateById,
  updateByEmail,
};

export default WaitlistDB;
