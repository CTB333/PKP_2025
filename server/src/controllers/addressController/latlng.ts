import { IAddress } from "../../interfaces/address";
import GeoLocation from "../../utils/GeoLocation";
import TryCatch from "../../utils/TryCatch";
import AddressValidation from "../../validation/addressValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { addresses: IAddress[] }) => void;

const latlng = async (
  rawData: any,
  controller: AbortController,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  await TryCatch(
    async () => {
      const createAddress = AddressValidation.createAddress(rawData);

      const addresses = await GeoLocation.getLatLng(createAddress, controller);

      onSuccess({ addresses });
    },
    async (err) => {
      onError(err);
    }
  );

export default latlng;
