import { IAddress } from "../../interfaces/address";
import BuisnessLogic from "../../logic";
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
          const address = await BuisnessLogic.Adresses.addressFromLatLng(rawData, session);

          onSuccess({ address });
        },
        async (err) => {
          onError(err);
          await abort();
        }
      )
  );

export default addressFromLatLng;
