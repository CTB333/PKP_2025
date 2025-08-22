import WaitlistDB from "../../db/waitlistDb";
import { MongoDoc } from "../../interfaces/mongo";
import { IWaitlist } from "../../interfaces/waitlist";
import { Waitlist } from "../../models/waitlistModel";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import UniqueId from "../../utils/UniqueId";
import WaitlistValidation from "../../validation/waitlistValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

// type OnSuccess = (params: { waitlist: IWaitlist }) => void;
type OnSuccess = (params: any) => void;

const createWaitlist = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  await SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          if (rawData?.oldFormId) {
            Log.green(`Using old form id`);
            const waitlist = await WaitlistDB.findByIdError(rawData.oldFormId);

            onSuccess({ waitlist: waitlist.toWaitlist() });
            return;
          }

          Log.green(`Using regular path`);
          const data = WaitlistValidation.createWaitlist(rawData);

          let waitlist: MongoDoc<Waitlist>;

          if (data.waitlistId) {
            try {
              Log.green(`Attempt update waitlist by ID`);
              waitlist = await WaitlistDB.updateById(
                data.waitlistId,
                data as IWaitlist,
                session
              );
            } catch (err) {
              Log.yellow(`Waitlist not found by id`);
              data.waitlistId = undefined;
            }
          }

          if (!data.waitlistId) {
            try {
              Log.green(`Attempting to find waitlist by email`);
              waitlist = await WaitlistDB.findByEmailError(data.email, session);
              Log.green(`Waitlist found`);
              Log.log(Log.json(waitlist));
            } catch (err) {
              Log.green(`Waitlist not found by email`);

              Log.green(`Creating waitlist`);
              waitlist = await WaitlistDB.createWaitlist(
                { ...data, waitlistId: UniqueId() },
                session
              );
            }
          }

          onSuccess({ waitlist: waitlist!.toWaitlist() });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default createWaitlist;
