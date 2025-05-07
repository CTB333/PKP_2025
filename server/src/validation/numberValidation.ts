import Log from "../utils/Log";

const isNumber = (data?: any) => {
  if (data === undefined || data === null) return false;

  if (!Number.isNaN(parseInt(data))) return true;

  if (typeof data === "number") return true;

  return false;
};

const greaterThanEqual18 = (data?: any) => {
  if (!isNumber(data)) return false;

  if ((data as number) >= 18) return true;

  return false;
};

const greaterThanEqual1 = (data?: any) => {
  if (!isNumber(data)) return false;

  if ((data as number) >= 1) return true;

  return false;
};

const greaterThanEqual21 = (data?: any) => {
  if (!isNumber(data)) return false;

  if ((data as number) >= 18) return true;

  return false;
};

const NumberValidation = {
  isNumber,
  greaterThanEqual18,
  greaterThanEqual21,
  greaterThanEqual1,
};

export default NumberValidation;
