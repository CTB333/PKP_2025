import PaymentDB from "../../db/paymentDb";
import TryCatch from "../../utils/TryCatch";
import EventValidation from "../../validation/eventValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {
  originalPrice: number;
  applicationFee: number;
  processingFee: number;
  totalFee: number;
  total: number;
}) => void;

const getDeposit = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { event } = await EventValidation.eventExists(rawData, session);

          const response = PaymentDB.getFees(event.vendorDepositCharge);

          onSuccess(response);
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getDeposit;
