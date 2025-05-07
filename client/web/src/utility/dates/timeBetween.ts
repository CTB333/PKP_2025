export const timeBetween = (
  date1: Date,
  date2: Date
): [number, number, number] => {
  let years = date2.getFullYear() - date1.getFullYear();
  let months = date2.getMonth() - date1.getMonth();
  let days = date2.getDate() - date1.getDate();

  // Adjust for negative values
  if (days < 0) {
    const daysInLastMonth = new Date(
      date2.getFullYear(),
      date2.getMonth(),
      0
    ).getDate();
    days += daysInLastMonth;
    months--;
  }
  if (months < 0) {
    months += 12;
    years--;
  }

  return [days, months, years];
};
