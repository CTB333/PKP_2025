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

// Event Interface

(() => {
  const data = {};

  try {
    // createAddress(data);
    AddressValidation.createAddress(data);
  } catch (err: any) {
    Log.red(`Validation test threw error`, false);
    Log.yellow(err.message);
  }
})();
