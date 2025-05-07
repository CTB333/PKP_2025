import ServiceDB from "../../db/serviceDb";
import UserDB from "../../db/userDb";
import { IService } from "../../interfaces/service";
import { IUser } from "../../interfaces/user";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import UniqueId from "../../utils/UniqueId";
import ServiceValidation from "../../validation/serviceValidation";
import UserValidation from "../../validation/userValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { service: IService; user: IUser }) => void;

const createService = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { title, desc, categories, uri, uriCrop } =
            ServiceValidation.createService(rawData);
          const { userId } = await UserValidation.mustBeAuth(rawData, session);

          const serviceDto: IService = {
            serviceId: UniqueId(),
            title,
            desc,
            categories,
            uri,
            uriCrop,
            organizerId: userId,
            events: [],
          };

          const service = (
            await ServiceDB.createService(serviceDto, session)
          ).toClientService();
          const user = (
            await UserDB.addService(userId, service.serviceId, session)
          ).toUser();

          onSuccess({ service, user });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default createService;
