const randomNumber = (max: number, min: number = 0) =>
  Math.floor(Math.random() * (max - min + 1) + min);

const NumberUtils = {
  randomNumber,
};

export default NumberUtils;
