// Address Interface

import Log from "../utils/Log";
import AddressValidation from "./addressValidation";
import { RULES, Validator, validatorThrowErrors } from "./basicValidation";

const createAddress = (data: any) => {
  const rules = {
    street: RULES.multiple(RULES.required, RULES.min(1)),
    city: RULES.multiple(RULES.required, RULES.min(1)),
    postal: RULES.multiple(RULES.required, RULES.min(1)),
    state: RULES.multiple(RULES.required, RULES.min(1)),
    country: RULES.multiple(RULES.required, RULES.min(1)),
  };

  validatorThrowErrors(
    data,
    new Validator(data, rules, {
      required: "Missing address :attribute",
    })
  );

  return {
    street: data.street as string,
    city: data.city as string,
    postal: data.postal as string,
    state: data.state as string,
    country: data.country as string,
  };
};

const hasLatLng = (data: any) => {
  const rules = {
    lat: RULES.multiple(RULES.required, RULES.min(1)),
    lng: RULES.multiple(RULES.required, RULES.min(1)),
  };
  const attributeName = {
    lat: "Latitude",
    lng: "Longitude",
  };
  validatorThrowErrors(
    data,
    new Validator(data, rules, {
      required: "Missing :attribute",
    })
  );
  return {
    lat: data.lat as number,
    lng: data.lng as number,
  };
};

// Event Interface

(() => {
  const data = {};

  try {
    //hasLatLng(data);
    AddressValidation.hasLatLng(data);
  } catch (err: any) {
    Log.red(`Validation test threw error`, false);
    Log.yellow(err.message);
  }
})();
