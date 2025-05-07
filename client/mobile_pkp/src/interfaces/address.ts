type ICreateAddressBase = {
  street: string;
  city: string;
  postal: string;
  state: string;
  country: string;
};

export type ICreateAddress = ICreateAddressBase & {
  lat?: number;
  lng?: number;
};

export type IAddress = ICreateAddressBase & {
  lat: number;
  lng: number;
};
