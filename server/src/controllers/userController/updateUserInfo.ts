import UserDB from "../../db/userDb";
import {
  PayoutInfoBuisnessType,
  PayoutInfoStructure,
} from "../../interfaces/payout";
import StripeService from "../../services/stripeService";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";
import { OnUserSuccess } from "./types";

type OnSuccess = (params: {}) => void;

const updateUserInfo = (
  rawData: any,
  onSuccess: OnUserSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { userId, user: oldUser } = await UserValidation.mustBeAuth(
            rawData,
            session
          );
          const data = UserValidation.updateUserInfo(rawData);
          let bankData:
            | { routingNumber: string; accountNumber: string }
            | undefined = undefined;
          let companyData:
            | {
                buisnessType: PayoutInfoBuisnessType;
                taxId: string;
                structure?: PayoutInfoStructure;
                companyName?: string;
                companyUrl?: string;
              }
            | undefined = undefined;
          const { ip } = UserValidation.ipAddress(rawData);

          if (rawData?.bankAccount) {
            bankData = UserValidation.addBank(rawData.bankAccount);
            UserValidation.mustHavePayout(oldUser);
          }

          if (rawData?.companyData) {
            companyData = UserValidation.payoutsSignUp(rawData.companyData);
          }

          let user = await UserDB.updateUserInfo(userId, data, session);

          if (bankData) {
            const bankAccount = await StripeService.createBankAccount({
              ...bankData,
              connectId: user.payoutInfo!.connectId,
              user,
            });
            user = await UserDB.addBankAccount(userId, bankAccount, session);
          }

          if (companyData) {
            await StripeService.updateConnectUser(user, { ...companyData, ip });
            user = await UserDB.createPayoutInfo(
              user.userId,
              { ...companyData, connectId: user.payoutInfo.connectId },
              session
            );
          }

          onSuccess({ user: user.toUser() });
        },
        async (err) => {
          const errMsg = err ?? "";
          let isStripeError =
            errMsg.includes("reclassification") ||
            errMsg.includes("company[") ||
            errMsg.includes("buisness");
          onError(
            isStripeError
              ? "Your buisness information can only be changed once every two days"
              : err
          );
          await abort();
        }
      )
  );

export default updateUserInfo;
