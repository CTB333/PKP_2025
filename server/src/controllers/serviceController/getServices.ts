import ServiceDB from "../../db/serviceDb";
import { IService } from "../../interfaces/service";
import { Service } from "../../models/serviceModel";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import ServiceValidation from "../../validation/serviceValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { services: IService[] }) => void;

const getServices = (rawData: any, onSuccess: OnSuccess, onError: OnError) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const { all, serviceIds } =
            ServiceValidation.getServicesValidation(rawData);

          let services = (await ServiceDB.findAll())
            .map((service) => service.toClientService())
            .filter((service) =>
              all ? true : serviceIds.includes(service.serviceId)
            );

          onSuccess({ services });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default getServices;
