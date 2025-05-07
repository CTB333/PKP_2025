import { IAddress } from "../../interfaces/address";
import GeoLocation from "../../utils/GeoLocation";
import TryCatch from "../../utils/TryCatch";
import AddressValidation from "../../validation/addressValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: { address?: IAddress }) => void;

const addressFromLatLng = (
  rawData: any,
  controller: AbortController,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  SessionController(
    async ({ session, abort }) =>
      await TryCatch(
        async () => {
          const location = AddressValidation.hasLatLng(rawData);

          const address = await GeoLocation.getAddressFromLatLng(location);

          onSuccess({ address });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default addressFromLatLng;
