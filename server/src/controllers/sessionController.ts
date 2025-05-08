import mongoose from "mongoose";

export type SessionFunctionParams = {
  session: mongoose.mongo.ClientSession;
  commit: () => Promise<void>;
  abort: () => Promise<void>;
};

type SessionFunction =
  | ((params: SessionFunctionParams) => void)
  | ((params: SessionFunctionParams) => Promise<void>);

const SessionController = async (callback: SessionFunction) => {
  const session = await mongoose.startSession();

  const commit = async () => {
    if (!session.inTransaction() && !session.transaction.isActive) return;
    await session.commitTransaction();
    if (session.hasEnded) return;
    await session.endSession();
  };

  const abort = async () => {
    if (!session.inTransaction() && !session.transaction.isActive) return;
    await session.abortTransaction();
    await session.endSession();
  };

  try {
    session.startTransaction();

    await callback({
      session,
      commit,
      abort,
    });

    await commit();
  } catch (err) {
    await abort();
  }
};

export default SessionController;
