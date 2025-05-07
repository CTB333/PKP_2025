import { IAddress } from "../../interfaces/address";
import GeoLocation from "../../utils/GeoLocation";
import TryCatch from "../../utils/TryCatch";
import StringValidation from "../../validation/stringValidation";
import SessionController from "../sessionController";
import { OnError } from "../types";

type OnSuccess = (params: {
  addresses: IAddress[];
  requestCount?: number;
}) => void;

const autoComplete = async (
  rawData: any,
  onSuccess: OnSuccess,
  onError: OnError
) =>
  await TryCatch(
    async () => {
      if (!rawData?.address) throw new Error(`Missing address`);

      if (StringValidation.isEmptyOrNull(rawData?.address))
        return onSuccess({
          addresses: [],
          requestCount: rawData?.requestCount,
        });

      const addressQuery = rawData.address as string;

      const addresses = await GeoLocation.autoComplete(addressQuery);

      onSuccess({ addresses, requestCount: rawData?.requestCount });
    },
    async (err) => {
      onError(err);
    }
  );

export default autoComplete;
