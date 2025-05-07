const copyDate = (date: Date) => {
  return new Date(date.getTime());
};

const subtractYears = (date: Date, years: number) => {
  const subtracted = new Date(date.getTime());
  subtracted.setFullYear(date.getFullYear() - years);
  return subtracted;
};

const toMidnight = (date: Date) => {
  const newDate = copyDate(date);
  newDate.setHours(0, 0, 0, 0);
  return newDate;
};

const DateUtils = {
  copyDate,
  subtractYears,
  toMidnight,
};

export default DateUtils;
