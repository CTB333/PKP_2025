const randomNumber = (max: number, min: number = 0) =>
  Math.floor(Math.random() * (max - min + 1) + min);

const formatToK = (input: number | string) => {
  const num = typeof input === 'string' ? parseFloat(input) : input;
  return `${
    Math.abs(num) > 999
      ? Math.sign(num) * parseFloat((Math.abs(num) / 1000).toFixed(1)) + 'k'
      : Math.sign(num) * Math.abs(num)
  }`;
};

const NumberUtils = {
  randomNumber,
  formatToK,
};

export default NumberUtils;
