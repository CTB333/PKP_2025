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
  await WaitlistModel.create([waitlist], { session });
  return waitlist;
};

const WaitlistDB = {
  findById,
  findByIdError,
  getAll,
  createWaitlist,
};

export default WaitlistDB;
