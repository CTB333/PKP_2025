const getUniqueValuesOnly = <T>(
  arr: T[],
  cb: (value: T, index: number, array: T[]) => [string, T],
) => [...new Map(arr.map(cb)).values()];

const ArrayFunctions = {
  getUniqueValuesOnly,
};

export default ArrayFunctions;
