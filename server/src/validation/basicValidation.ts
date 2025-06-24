// Documentation can be found here
// https://github.com/mikeerickson/validatorjs#readme

import ValidatorJs from "validatorjs";
import Log from "../utils/Log";

export const RULES = {
  required: "required",
  present: "present",
  string: "string",
  boolean: "boolean",
  integer: "integer",
  numeric: "numeric",
  url: "url", // Validate that an attribute has a valid URL format
  array: "array", // The field under validation must be a string.

  min: (len: number) => `min:${len}`,
  max: (len: number) => `max:${len}`,
  same: (attr: string) => `same:${attr}`, // The given field must match the field under validation.
  size: (len: number) => `size:${len}`, // The field under validation must have a size matching the given value. For string data, value corresponds to the number of characters. For numeric data, value corresponds to a given integer value.
  in: (vals: string[]) => `in:${vals.join(",")}`, // The field under validation must be included in the given list of values. The field can be an array or string.
  multiple: (...params: string[]) => params.join("|"),
};

export const Validator = ValidatorJs;

export const validatorThrowErrors = (
  validator: ValidatorJs.Validator<any>,
  attributeNames: ValidatorJs.AttributeNames = {},
  log = false
) => {
  validator.setAttributeNames(attributeNames);

  if (validator.passes()) return;

  const allErrors = validator.errors.all();

  log && Log.red(`Invalid data`, false);
  log && Log.yellow(Log.json(allErrors), false);
  log && Log.yellow(Log.json(validator.input));

  for (let key in allErrors) {
    const error = validator.errors.first(key);

    if (error) throw new Error(error);
  }
};

export const testValidation = () => {
  const logTest = (
    title: string,
    data: any,
    rules: any,
    validator: ValidatorJs.Validator<any> = new ValidatorJs(data, rules)
  ) => {
    Log.green(`Testing ${title}`);

    Log.blue(`Data:`, false);
    Log.blue(Log.json(data), false);
    Log.yellow(`Rules:`, false);
    Log.yellow(Log.json(rules), false);

    let passed = validator.passes();

    passed ? Log.green(`passed`) : Log.red(`failed`);
  };

  const logEndTest = () => Log.log(`-------------------------------`);

  // Setup

  let data: any = {};
  let rules: any = {};

  Log.log(``);

  // Testing required rule
  const testRequired = () => {
    data = {
      name: "John Doe",
    };
    rules = {
      name: RULES.required,
    };
    logTest(`required verification pass`, data, rules);

    data = {
      name: "",
    };
    logTest(`required verification fail`, data, rules);

    data = {
      name: undefined,
    };
    logTest(`required verification fail`, data, rules);

    data = {
      name: null,
    };
    logTest(`required verification fail`, data, rules);

    logEndTest();
  };

  // Testing min rule
  const testMin = () => {
    data = {
      name: "123",
    };
    rules = {
      name: RULES.min(3),
    };
    logTest(`min length of 3 validation passes`, data, rules);

    data = {
      name: "1234",
    };
    logTest(`min length of 3 validation passes`, data, rules);

    data = {
      name: "12",
    };
    logTest(`min length of 3 validation fails`, data, rules);

    data = {
      name: 2,
    };
    logTest(`min value of 3 validation fails`, data, rules);

    data = {
      name: 4,
    };
    logTest(`min value of 3 validation passes`, data, rules);

    logEndTest();
  };

  // Testing max rule
  const testMax = () => {
    data = {
      name: "123",
    };
    rules = {
      name: RULES.max(3),
    };
    logTest(`max length of 3 validation passes`, data, rules);

    data = {
      name: "1234",
    };
    logTest(`max length of 3 validation fails`, data, rules);

    data = {
      name: 2,
    };
    logTest(`max value of 3 validation passes`, data, rules);

    data = {
      name: 4,
    };
    logTest(`max value of 3 validation fails`, data, rules);

    logEndTest();
  };

  // Testing present rule
  const testPresent = () => {
    data = {
      name: "John Doe",
    };
    rules = {
      name: RULES.present,
    };
    logTest(`present validation passes`, data, rules);

    data = {
      name: "",
    };
    logTest(`present validation passes`, data, rules);

    data = {
      name: undefined,
    };
    logTest(`present validation fails`, data, rules);

    data = {
      name: null,
    };
    logTest(`present validation fails`, data, rules);

    logEndTest();
  };

  // Testing same rule
  const testSame = () => {
    data = {
      name: "John",
      username: "John",
    };
    rules = {
      name: RULES.present,
      username: RULES.same("name"),
    };
    logTest(`same validation passes`, data, rules);

    data = {
      name: "John",
      username: "Jack",
    };
    logTest(`same validation fails`, data, rules);

    data = {
      name: null,
      username: null,
    };
    logTest(`same validation passes`, data, rules);

    data = {
      name: null,
      username: undefined,
    };
    logTest(`same validation passes`, data, rules);

    data = {
      name: null,
      username: "",
    };
    logTest(`same validation passes`, data, rules);

    data = {
      name: "123",
      username: "123",
    };
    rules = {
      name: RULES.min(3),
      username: RULES.same("name"),
    };
    logTest(`same validation passes`, data, rules);

    data = {
      name: "123",
      username: "1234",
    };
    logTest(`same validation fails`, data, rules);

    data = {
      name: "123",
      username: "12",
    };
    logTest(`same validation fails`, data, rules);

    data = {
      name: "123",
      username: "321",
    };
    logTest(`same validation fails`, data, rules);

    logEndTest();
  };

  // Testing size rule
  const testSize = () => {
    data = {
      name: "123",
      number: 10,
    };
    rules = {
      name: RULES.size(3),
      number: RULES.size(10),
    };
    logTest(`size validation passes`, data, rules);

    data = {
      name: "12",
      number: 5,
    };
    logTest(`size validation fails`, data, rules);

    data = {
      name: "123",
      number: 5,
    };
    logTest(`size validation fails`, data, rules);

    data = {
      array: [1],
    };
    rules = {
      array: RULES.size(1),
    };
    logTest(`size validation passes`, data, rules);

    data = {
      array: [],
    };
    logTest(`size validation fails`, data, rules);

    logEndTest();
  };

  // Testing array rule
  const testArray = () => {
    data = {
      array: [],
    };
    rules = {
      array: RULES.array,
    };
    logTest(`array validation passes`, data, rules);

    data = {
      array: undefined,
    };
    logTest(`array validation passes (edge case)`, data, rules); // Edge case

    data = {
      array: null,
    };
    logTest(`array validation passes (edge case)`, data, rules); // Edge case

    data = {
      array: 1,
    };
    logTest(`array validation fails`, data, rules);

    logEndTest();
  };

  // Testing multiple rules
  const testMultiple = () => {
    data = {
      array: [],
    };
    rules = {
      array: RULES.multiple(RULES.array, RULES.present),
    };
    logTest(`multiple validation passes`, data, rules);

    data = {
      array: undefined,
    };
    logTest(`multiple validation fails`, data, rules);

    data = {
      array: null,
    };
    logTest(`multiple validation passes (edge case)`, data, rules); // edge case

    data = {
      array: [1],
    };
    rules = {
      array: RULES.multiple(RULES.array, RULES.required),
    };
    logTest(`multiple validation passes`, data, rules);

    data = {
      array: [],
    };
    logTest(`multiple validation fails`, data, rules);

    data = {
      array: undefined,
    };
    logTest(`multiple validation fails`, data, rules);

    data = {
      array: null,
    };
    logTest(`multiple validation fails`, data, rules);

    data = {
      array: [1],
    };
    rules = {
      array: RULES.multiple(RULES.array, RULES.min(0)),
    };
    logTest(`multiple validation passes`, data, rules);

    data = {
      array: [],
    };
    logTest(`multiple validation passes`, data, rules);

    data = {
      array: undefined,
    };
    rules = {
      array: RULES.multiple(RULES.array, RULES.required, RULES.min(0)),
    };
    logTest(`multiple validation fails`, data, rules);

    data = {
      array: null,
    };
    rules = {
      array: RULES.multiple(RULES.array, RULES.required, RULES.min(0)),
    };
    logTest(`multiple validation fails`, data, rules);

    logEndTest();
  };

  // Testing in rules
  const testIn = () => {
    data = {
      name: "John",
    };
    rules = {
      name: RULES.in(["John", "Jane"]),
    };
    logTest(`in validation passes`, data, rules);

    data = {
      name: "Jane",
    };
    logTest(`in validation passes`, data, rules);

    data = {
      name: "Doe",
    };
    logTest(`in validation fails`, data, rules);

    logEndTest();
  };

  // testRequired();
  // testMin();
  // testMax();
  // testPresent();
  // testSame();
  // testSize();
  // testArray();
  // testMultiple();
  // testIn();
};
