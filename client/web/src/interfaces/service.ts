export type IService = {
  serviceId: string;
  title: string;
  desc: string;
  categories: string[];
  uri: string;
  uriCrop?: string;
  organizerId: string;
  events: string[];
};

export type IVendorServiceDto = {
  vendor: string;
  services: IServiceDatesDto[];
};

export type IServiceDatesDto = {
  serviceId: string;
  dates: string[];
};
