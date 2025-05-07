import { OnError } from "./../types";
import TryCatch from "../../utils/TryCatch";
import SessionController from "../sessionController";
import { IUser } from "../../interfaces/user";
import UserDB from "../../db/userDb";
import StripeService from "../../services/stripeService";
import UniqueId from "../../utils/UniqueId";
import UserValidation from "../../validation/userValidation";
import Hash from "../../utils/Hash";
import { PayoutInfoBuisnessType } from "../../interfaces/payout";
import {
  NotificationAction,
  NotificationType,
} from "../../interfaces/notifications";

type OnSuccess = (params: { user: IUser }) => void;

const signUpUser = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const data = UserValidation.signUpValidation(rawData);
          const newPwd = await Hash.encrypt(data.password);

          const userData: IUser = {
            ...data,
            userId: UniqueId(),
            password: newPwd,
            events: [],
            services: [],
            paymentInfo: {
              customerId: "",
              paymentMethods: [],
              refundIds: [],
            },
            payoutInfo: {
              connectId: "",
              taxId: "",
              buisnessType: PayoutInfoBuisnessType.Individual,
              structure: "",
              companyName: "",
              companyUrl: "",
              hasUrl: false,
              isValid: false,
              payouts: [],
            },
            bankAccount: {
              bankAccountId: "",
              country: "",
              currency: "",
              last4: "",
              name: "",
              routingNumber: "",
              isValid: false,
            },
            notifications: [
              {
                type: NotificationType.User,
                action: NotificationAction.PayoutSignUp,
                createdOn: new Date().getTime(),
                notificationId: UniqueId(),
                title: `Finish setting up your account by registering to accept payments`,
                viewed: false,
              },
            ],
          };

          const customerId = await StripeService.createCustomer(userData);
          userData.paymentInfo.customerId = customerId;

          let user = await UserDB.createUser(userData, session);

          // TODO remove test data
          const cardDetails = await StripeService.createTestCards(customerId);
          user = await UserDB.setPaymentMethods(
            user.userId,
            cardDetails,
            session
          );

          onSuccess({ user: user.toUser() });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default signUpUser;
