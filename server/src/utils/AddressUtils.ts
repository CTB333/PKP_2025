import { IAddress } from "../interfaces/address";

const areAddressesTheSame = (addyOne?: IAddress, addyTwo?: IAddress) => {
  if (!addyOne && addyTwo) return false;
  if (addyOne && !addyTwo) return false;

  if (!addyOne || !addyTwo) return true;

  if (addyOne.street !== addyTwo.street) return false;
  if (addyOne.city !== addyTwo.city) return false;
  if (addyOne.postal !== addyTwo.postal) return false;
  if (addyOne.state !== addyTwo.state) return false;
  if (addyOne.country !== addyTwo.country) return false;

  return true;
};

const areAddressesTheSameWithLatLng = (
  addyOne?: IAddress,
  addyTwo?: IAddress
) => {
  if (!areAddressesTheSame(addyOne, addyTwo)) return false;

  if (!addyOne || !addyTwo) return true;

  if (addyOne.lat !== addyTwo.lat) return false;
  if (addyOne.lng !== addyTwo.lng) return false;

  return true;
};

const AddressUtils = {
  areAddressesTheSame,
  areAddressesTheSameWithLatLng,
};

export default AddressUtils;
