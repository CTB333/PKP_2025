import { IService } from "../../interfaces/service";
import TryCatch from "../../utils/TryCatch";
import ServiceValidation from "../../validation/serviceValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { service: IService }) => void;

const getService = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { service } = await ServiceValidation.serviceExists(
            rawData,
            session
          );
          onSuccess({ service: service.toClientService() });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getService;
