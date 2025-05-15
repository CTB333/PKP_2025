import minimist from "minimist";

export const getArgs = () => {
  return minimist(process.argv.slice(2));
};
