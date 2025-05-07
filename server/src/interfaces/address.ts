export type ICreateAddress = {
  street: string;
  city: string;
  postal: string;
  state: string;
  country: string;
};

export type IAddress = ICreateAddress & {
  lat: number;
  lng: number;
};
