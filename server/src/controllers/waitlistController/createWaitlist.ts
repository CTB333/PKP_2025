import WaitlistDB from "../../db/waitlistDb";
import { IWaitlist } from "../../interfaces/waitlist";
import TryCatch from "../../utils/TryCatch";
import UniqueId from "../../utils/UniqueId";
import WaitlistValidation from "../../validation/waitlistValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { waitlist: IWaitlist }) => void;

const createWaitlist = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  await SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const data = WaitlistValidation.createWaitlist(rawData);

          const waitlist = await WaitlistDB.createWaitlist(
            { ...data, waitlistId: UniqueId() },
            session
          );

          onSuccess({ waitlist: waitlist.toWaitlist() });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default createWaitlist;
