const cutString = (str: string, maxLength: number = 30) => {
  if (str.length <= maxLength) return str;

  let cut = str.slice(0, maxLength - 3);

  return cut + "...";
};

const capitalizeWords = (str: string) =>
  str
    .toLowerCase()
    .split(" ")
    .map((word) => {
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");

export const TextUtils = {
  cutString,
  capitalizeWords,
};
