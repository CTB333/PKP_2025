import { ICreateAddress } from "../../../interfaces/address";
import GeoLocation from "../../../utils/GeoLocation";

export const VALID_ADDRESSES: ICreateAddress[] = [
  {
    street: "65 Marine Dr",
    city: "Buffalo",
    postal: "14228",
    state: "NY",
    country: "US",
  },
  {
    street: "666 South Ave",
    city: "Rochester",
    postal: "14620",
    state: "NY",
    country: "USA",
  },
  {
    street: "791 Meigs St",
    city: "Rochester",
    postal: "14620",
    state: "NY",
    country: "USA",
  },
  // {
  //   street: "155 Pattonwood Dr",
  //   city: "Rochester",
  //   postal: "14617",
  //   state: "NY",
  //   country: "USA",
  // },
  // {
  //   street: "18 Bennington Dr",
  //   city: "Rochester",
  //   postal: "14616",
  //   state: "NY",
  //   country: "USA",
  // },
  // {
  //   street: "",
  //   city: "",
  //   postal: "",
  //   state: "",
  //   country: "",
  // },
];

export const getAddressCoords = async (addy: ICreateAddress) =>
  await GeoLocation.getLatLng(addy, new AbortController());

export const getAllAddresses = async () => {
  const addresses = await Promise.all(
    VALID_ADDRESSES.map(async (address) => (await getAddressCoords(address))[0])
  );
  return addresses;
};
