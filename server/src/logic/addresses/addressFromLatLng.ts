import { ClientSession } from "mongoose";
import GeoLocation from "../../utils/GeoLocation";
import AddressValidation from "../../validation/addressValidation";

export const addressFromLatLng = async (rawData: any, session: ClientSession) => {
        const location = AddressValidation.hasLatLng(rawData);

          const address = await GeoLocation.getAddressFromLatLng(location);

          return address;
}