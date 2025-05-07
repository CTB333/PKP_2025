const isString = (data?: any) => {
  if (data === undefined || data === null) return false;

  if (typeof data !== "string") return false;

  return true;
};

const isEmptyOrNull = (data?: any) => {
  if (!isString(data) || (data as string).length === 0) return true;

  return false;
};

const isEmpty = (data?: any) => {
  if (!isString(data)) return false;

  if ((data as string).length === 0) return true;

  return false;
};

const isStringArray = (data?: any, canBeEmptyArray = false) => {
  if (!Array.isArray(data)) return false;

  for (let dp of data as any[]) {
    if (StringValidation.isEmptyOrNull(dp)) return false;
  }

  if (canBeEmptyArray) return true;

  if ((data as any[]).length === 0) return false;

  return true;
};

const StringValidation = {
  isString,
  isEmpty,
  isEmptyOrNull,
  isStringArray,
};

export default StringValidation;
