import { IAddress, ICreateAddress } from "../interfaces/address";
import NumberValidation from "./numberValidation";
import StringValidation from "./stringValidation";

const createAddress = (data?: any): ICreateAddress => {
  if (StringValidation.isEmptyOrNull(data?.street))
    throw new Error(`Missing address street`);
  if (StringValidation.isEmptyOrNull(data?.city))
    throw new Error(`Missing address city`);
  if (StringValidation.isEmptyOrNull(data?.postal))
    throw new Error(`Missing address postal`);
  if (StringValidation.isEmptyOrNull(data?.state))
    throw new Error(`Missing address state`);
  if (StringValidation.isEmptyOrNull(data?.country))
    throw new Error(`Missing address country`);

  return {
    street: data.street as string,
    city: data.city as string,
    postal: data.postal as string,
    state: data.state as string,
    country: data.country as string,
  };
};

const address = (data: any): IAddress => {
  const addressData = createAddress(data);

  const latLng = hasLatLng(data);

  return {
    ...addressData,
    ...latLng,
  };
};

const hasLatLng = (data: any) => {
  if (!NumberValidation.isNumber(data?.lat))
    throw new Error(`Missing latitude`);
  if (!NumberValidation.isNumber(data?.lng))
    throw new Error(`Missing longitude`);
  return {
    lat: data.lat as number,
    lng: data.lng as number,
  };
};

const AddressValidation = {
  createAddress,
  address,
  hasLatLng,
};

export default AddressValidation;
