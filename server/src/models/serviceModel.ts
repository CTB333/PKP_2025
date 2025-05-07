import {
  Prop,
  PropType,
  getModelForClass,
  modelOptions,
  prop,
} from "@typegoose/typegoose";
import {
  IService,
  IServiceDatesDto,
  IVendorServiceDto,
} from "./../interfaces/service";
import ImageUtils from "../utils/ImageUtils";

@modelOptions({ schemaOptions: { collection: "Services" } })
export class Service implements IService {
  @prop({ type: String, required: true })
  serviceId: string;
  @prop({ type: String, required: true })
  title: string;
  @prop({ type: String, required: true })
  desc: string;
  @prop({ type: () => [String], required: true }, PropType.ARRAY)
  categories: string[];
  @prop({ type: String, required: true })
  uri: string;
  @prop({ type: String, required: false })
  uriCrop?: string;
  @prop({ type: String, required: true })
  organizerId: string;
  @prop({ type: () => [String], required: true }, PropType.ARRAY)
  events: string[];

  constructor(props: IService) {
    this.serviceId = props.serviceId;
    this.title = props.title;
    this.desc = props.desc;
    this.categories = props.categories;
    this.uri = props.uri;
    this.uriCrop = props.uriCrop;
    this.organizerId = props.organizerId;
    this.events = props.events;
  }

  toService() {
    return new Service(this);
  }

  toClientService() {
    const uri = this.uri.includes("http")
      ? this.uri
      : (ImageUtils.toUri(this.uri) as string);
    const uriCrop = this.uriCrop?.includes("http")
      ? this.uriCrop
      : ImageUtils.toUri(this.uriCrop);
    const service = new Service(this);

    service.uri = uri;
    service.uriCrop = uriCrop;

    return service;
  }
}

export class VendorServiceDto implements IVendorServiceDto {
  @prop({ type: String, required: true })
  vendor: string;
  @prop(
    { type: () => [ServiceDatesDto], required: true, _id: false },
    PropType.ARRAY
  )
  services: ServiceDatesDto[];

  constructor() {
    this.vendor = "";
    this.services = [];
  }

  setAll(props: IVendorServiceDto) {
    this.vendor = props.vendor;
    this.services = props.services.map((v) => new ServiceDatesDto(v));
  }

  setVendor(vendorId: string) {
    this.vendor = vendorId;
  }

  setServices(services: ServiceDatesDto[]) {
    this.services = services;
  }

  toVendorServiceDto() {
    let dto = new VendorServiceDto();
    dto.setAll(this);
    return dto;
  }

  serviceExists(serviceId: string) {
    let found = this.services.find((v) => v.serviceId === serviceId);
    if (found) return true;
    return false;
  }

  getServiceDates(serviceId: string) {
    let found = this.services.find((v) => v.serviceId === serviceId);
    if (found) return found;
    return undefined;
  }

  getServiceDatesError(serviceId: string) {
    let service = this.getServiceDates(serviceId);
    if (!service) throw new Error(`Service ${serviceId} could not be found`);
    return service;
  }

  serviceExistsWithDates(serviceId: string, dateIds: string[]) {
    let service = this.getServiceDates(serviceId);
    if (!service) return false;

    let dates = service.dates;
    if (dates.length !== dateIds.length) return false;

    return dateIds.every((v) => dates.includes(v));
  }

  updateServiceDates(serviceId: string, dateIds: string[]) {
    let service = this.getServiceDates(serviceId);
    if (!service) return;

    service.dates = dateIds;
    return service;
  }
}

export class ServiceDatesDto implements IServiceDatesDto {
  @prop({ type: String, required: true })
  serviceId: string;
  @prop({ type: () => [String], required: true }, PropType.ARRAY)
  dates: string[];

  constructor(props: IServiceDatesDto) {
    this.serviceId = props.serviceId;
    this.dates = props.dates;
  }

  toServiceDateDto() {
    return new ServiceDatesDto(this);
  }
}

export const ServiceModel = getModelForClass(Service);
