import ServiceDB from "../db/serviceDb";
import { Session } from "../interfaces/mongo";
import { IServiceDatesDto } from "../interfaces/service";
import Log from "../utils/Log";
import StringValidation from "./stringValidation";
import UserValidation from "./userValidation";

const createService = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.title))
    throw new Error(`Missing service title`);
  if (StringValidation.isEmptyOrNull(data?.desc))
    throw new Error(`Missing service description`);
  if (StringValidation.isEmptyOrNull(data?.uri))
    throw new Error(`Missing service image`);
  if (data?.uriCrop && StringValidation.isEmptyOrNull(data?.uriCrop))
    throw new Error(`Missing cropped service image`);
  if (!Array.isArray(data?.categories))
    throw new Error(`Missing service categories`);

  for (let val of data?.categories as any[]) {
    if (StringValidation.isEmptyOrNull(val))
      throw new Error(`Service category is not right type`);
  }

  return {
    title: data.title as string,
    desc: data.desc as string,
    categories: data.categories as string[],
    uri: data.uri as string,
    uriCrop: data.uriCrop as string,
  };
};

const getServicesValidation = (data: any) => {
  if (
    data?.all === undefined ||
    data?.all === null ||
    typeof data?.all !== "boolean"
  )
    throw new Error(`Missing argument: all`);
  if (data?.serviceIds === undefined || data?.serviceIds === null)
    throw new Error(`Missing argument: serviceIds`);
  if (!Array.isArray(data.serviceIds))
    throw new Error(`Invalid argument type: serviceIds`);

  return {
    all: data.all as boolean,
    serviceIds: data.serviceIds as string[],
  };
};

const isServiceDatesDto = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.serviceId))
    throw new Error(`Service missing service id`);
  if (!StringValidation.isStringArray(data?.dates))
    throw new Error(`Service dates of wrong type`);

  const serviceDatesDto: IServiceDatesDto = {
    serviceId: data.serviceId,
    dates: data.dates,
  };

  return serviceDatesDto;
};

const serviceId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.serviceId))
    throw new Error(`Missing service id`);

  return {
    serviceId: data.serviceId as string,
  };
};

const serviceExists = async (data: any, session?: Session) => {
  const { serviceId } = ServiceValidation.serviceId(data);

  Log.green(serviceId, false);

  const service = await ServiceDB.findByIdError(serviceId, session);

  return {
    service,
    serviceId,
  };
};

const removeService = async (data: any, session: Session = null) => {
  const { serviceId, service } = await ServiceValidation.serviceExists(
    data,
    session
  );
  const { userId } = UserValidation.userId(data);

  if (service.organizerId !== userId)
    throw new Error(`Must be organizer to complete action`);

  return {
    serviceId,
    userId,
  };
};

const ServiceValidation = {
  createService,
  getServicesValidation,
  isServiceDatesDto,
  serviceId,
  serviceExists,
  removeService,
};

export default ServiceValidation;
