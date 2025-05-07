const isDefined = (data: any) => {
  if (data === undefined || data === null) return false;

  return true;
};

const isBoolean = (data: any) => {
  if (!isDefined(data)) return false;

  if (typeof data === "boolean") return true;

  return false;
};

export const BoolValidation = {
  isDefined,
  isBoolean,
};
