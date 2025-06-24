const milliseconds = (millisec: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, millisec));
};

const seconds = (sec: number) => milliseconds(sec * 1000);

const Delay = {
  milliseconds,
  seconds,
};
export default Delay;
