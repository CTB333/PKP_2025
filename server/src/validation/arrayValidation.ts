const isEmpty = (data?: any) => {
  if (!Array.isArray(data)) return true;

  if ((data as any[]).length === 0) return true;

  return false;
};

const isArray = (data?: any) => Array.isArray(data);

const ArrayValidation = {
  isEmpty,
  isArray,
};

export default ArrayValidation;
