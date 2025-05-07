export const cutString = (str: string, maxLength: number = 30) => {
  if (str.length <= maxLength) return str;

  let cut = str.slice(0, maxLength - 3);

  return cut + "...";
};
