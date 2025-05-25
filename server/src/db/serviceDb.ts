import { MongoDoc, Session } from "../interfaces/mongo";
import { IService } from "../interfaces/service";
import { Service, ServiceModel } from "../models/serviceModel";
import Log from "../utils/Log";

const findById = async (serviceId: string, session: Session = null) => {
  const service = await ServiceModel.findOne({ serviceId }).session(session);
  if (service) return service as MongoDoc<Service>;
  return undefined;
};

const findByIdError = async (serviceId: string, session: Session = null) => {
  Log.blue(serviceId, false);
  const service = await findById(serviceId, session);
  Log.green(Log.json(service));
  if (service) return service;

  throw new Error(`Could not find service ${serviceId}`);
};

const findByIds = async (serviceIds: string[], session: Session = null) => {
  const services = [];
  for await (let serviceId of serviceIds) {
    const service = await findById(serviceId, session);
    if (service) services.push(service);
  }
  return services;
};

const findByIdsError = async (
  serviceIds: string[],
  session: Session = null
) => {
  const services = [];
  for await (let serviceId of serviceIds) {
    const service = await findByIdError(serviceId, session);
    services.push(service);
  }
  return services;
};

const findAll = async (session: Session = null) => {
  const services = await ServiceModel.find({}).session(session);

  return services as MongoDoc<Service>[];
};

const findByIdList = async (serviceIds: string[], session: Session = null) => {
  return (await ServiceModel.find({
    serviceId: { $in: serviceIds },
  }).session(session)) as MongoDoc<Service>[];
};

const createService = async (serviceDto: IService, session: Session = null) => {
  const serviceModel = new Service(serviceDto);
  const service = (await ServiceModel.create([serviceModel], { session }))[0];
  return service as MongoDoc<Service>;
};

const editService = async (serviceDto: IService, session: Session = null) => {
  let service = await findByIdError(serviceDto.serviceId, session);

  service.title = serviceDto.title;
  service.desc = serviceDto.desc;
  service.categories = serviceDto.categories;
  service.uri = serviceDto.uri;
  service.uriCrop = serviceDto.uriCrop;

  service = await service.save({ session });
  return service;
};

const addEvent = async (
  serviceId: string,
  eventId: string,
  session: Session = null
) => {
  let service = await findByIdError(serviceId, session);
  if (service.events.includes(eventId)) return service;

  service.events.push(eventId);

  service = await service.save({ session });
  return service;
};

const addEventToServices = async (
  eventId: string,
  serviceIds: string[],
  session: Session = null
) => {
  let services = (await Promise.all(
    serviceIds.map(async (serviceId) => await findByIdError(serviceId, session))
  )) as MongoDoc<Service>[];

  services.forEach(async (service) => {
    service.events.push(eventId);
    await service.save({ session });
  });
};

const removeEventFromService = async (
  serviceId: string,
  eventId: string,
  session: Session = null
) => {
  let service = await findByIdError(serviceId, session);
  if (!service.events.includes(eventId)) return service;

  service.events = service.events.filter((evId) => evId !== eventId);

  service = await service.save({ session });
  return service;
};

const removeEventFromServices = async (
  eventId: string,
  serviceIds: string[],
  session: Session = null
) => {
  let services = (await Promise.all(
    serviceIds.map(async (serviceId) => await findByIdError(serviceId, session))
  )) as MongoDoc<Service>[];

  services.forEach(async (service) => {
    service.events = service.events.filter((evId) => eventId !== evId);
    await service.save({ session });
  });
};

const search = async (query: string, session: Session = null) => {
  const services = await ServiceModel.find({
    $or: [
      { title: { $regex: ".*" + query + ".*", $options: "i" } },
      { desc: { $regex: ".*" + query + ".*", $options: "i" } },
    ],
  });

  return services as MongoDoc<Service>[];
};

const removeService = async (
  serviceId: string,
  userId: string,
  session: Session = null
) => {
  const service = await findByIdError(serviceId, session);

  if (service.organizerId !== userId)
    throw new Error(`Action not allowed, must be creator`);

  await ServiceModel.findByIdAndDelete(service._id);

  return service;
};

const ServiceDB = {
  createService,
  editService,

  findById,
  findByIds,
  findByIdsError,
  findByIdError,
  findAll,
  findByIdList,

  addEvent,
  addEventToServices,
  removeEventFromService,
  removeEventFromServices,

  search,

  removeService,
};

export default ServiceDB;
