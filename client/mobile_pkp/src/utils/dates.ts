import {IEventDate} from '../interfaces/dates';

export const ALLMONTHS = {
  jan: {
    value: 1,
    fullName: 'January',
    shortName: 'Jan',
  },
  feb: {
    value: 2,
    fullName: 'February',
    shortName: 'Feb',
  },
  mar: {
    value: 3,
    fullName: 'March',
    shortName: 'Mar',
  },
  apr: {
    value: 4,
    fullName: 'April',
    shortName: 'Apr',
  },
  may: {
    value: 5,
    fullName: 'May',
    shortName: 'May',
  },
  jun: {
    value: 6,
    fullName: 'June',
    shortName: 'Jun',
  },
  jul: {
    value: 7,
    fullName: 'July',
    shortName: 'Jul',
  },
  aug: {
    value: 8,
    fullName: 'August',
    shortName: 'Aug',
  },
  sep: {
    value: 9,
    fullName: 'September',
    shortName: 'Sep',
  },
  oct: {
    value: 10,
    fullName: 'October',
    shortName: 'Oct',
  },
  nov: {
    value: 11,
    fullName: 'November',
    shortName: 'Nov',
  },
  dec: {
    value: 12,
    fullName: 'December',
    shortName: 'Dec',
  },
};

export const ALLDAYS = {
  sun: {
    fullName: 'Sunday',
    shortName: 'Sun',
  },
  mon: {
    fullName: 'Monday',
    shortName: 'Mon',
  },
  tue: {
    fullName: 'Tuesday',
    shortName: 'Tue',
  },
  wed: {
    fullName: 'Wednesday',
    shortName: 'Wed',
  },
  thu: {
    fullName: 'Thursday',
    shortName: 'Thu',
  },
  fri: {
    fullName: 'Friday',
    shortName: 'Fri',
  },
  sat: {
    fullName: 'Saturday',
    shortName: 'Sat',
  },
};

export const getTimeDifference = (date1: Date, date2: Date) => {
  // Ensure both inputs are Date objects
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  // Get the absolute difference in milliseconds
  let diffInMilliseconds = Math.abs(d2.getTime() - d1.getTime());

  // Convert the time difference into different units
  const seconds = Math.floor(diffInMilliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  // Months and years are approximate as they depend on calendar specifics
  const years = d2.getFullYear() - d1.getFullYear();
  const months = years * 12 + (d2.getMonth() - d1.getMonth());

  return {
    seconds: seconds,
    minutes: minutes,
    hours: hours,
    days: days,
    months: months,
    years: years,
  };
};

export const timeAgo = (date1: Date, date2 = new Date(), subFix = ' ago') => {
  const diff = getTimeDifference(date1, date2);

  if (diff.years > 0) {
    return `${diff.years} year${diff.years > 1 ? 's' : ''}${subFix}`;
  } else if (diff.months > 0) {
    return `${diff.months} month${diff.months > 1 ? 's' : ''}${subFix}`;
  } else if (diff.days > 0) {
    return `${diff.days} day${diff.days > 1 ? 's' : ''}${subFix}`;
  } else if (diff.hours > 0) {
    return `${diff.hours} hour${diff.hours > 1 ? 's' : ''}${subFix}`;
  } else if (diff.minutes > 0) {
    return `${diff.minutes} minute${diff.minutes > 1 ? 's' : ''}${subFix}`;
  } else {
    return `${diff.seconds} second${diff.seconds > 1 ? 's' : ''}${subFix}`;
  }
};

export const minutesAhead = (min: number, date: Date) => {
  let endDate = new Date(date.getTime());
  endDate.setMinutes(endDate.getMinutes() + min);
  return endDate;
};

export const hoursAhead = (hours: number, date: Date) => {
  let endDate = new Date(date.getTime());
  endDate.setHours(endDate.getHours() + hours);
  return endDate;
};

export const toNearestHour = (date: Date) => {
  const min = date.getMinutes();
  if (min > 30) date.setHours(date.getHours() + 1);
  date.setMinutes(0, 0, 0);
  return date;
};

export const toBeginingOfDay = (date: Date) => {
  date.setHours(0, 0, 0, 0);
  return date;
};

export const toEndOfDay = (date: Date) => {
  date.setHours(23, 59, 59, 0);
  return date;
};

export const copyDate = (date: Date) => new Date(date.getTime());

export const subtractYears = (date: Date, years: number) => {
  const newDate = copyDate(date);
  newDate.setFullYear(newDate.getFullYear() - years);
  return newDate;
};

export const setTo12HourTime = (
  date: Date,
  hour: number,
  amPm: 'AM' | 'PM',
): Date => {
  if (hour < 1 || hour > 12) {
    throw new Error('Hour must be between 1 and 12');
  }

  let newHour = hour;
  if (amPm === 'PM' && hour !== 12) {
    newHour += 12;
  } else if (amPm === 'AM' && hour === 12) {
    newHour = 0;
  }

  const newDate = new Date(date);
  newDate.setHours(newHour);
  newDate.setMinutes(0);
  newDate.setSeconds(0);
  newDate.setMilliseconds(0);

  return newDate;
};

export const isDateBetween = (
  check: Omit<IEventDate, 'dateId'>,
  other: Omit<IEventDate, 'dateId'>,
) => check.start < other.end && check.end > other.start;

export const getConflictingDates = (dates: IEventDate[]) => {
  type IConflictDatesResult = IEventDate & {
    hasOverlap: boolean;
    conflicts: Set<string>;
  };

  const sorted = [...dates].sort((a, b) => a.start - b.start);

  const result: Map<string, IConflictDatesResult> = new Map();
  const active: IConflictDatesResult[] = [];

  for (const current of sorted) {
    while (active.length > 0 && active[0].end <= current.start) {
      active.shift();
    }

    const hasOverlap = active.length > 0;

    const newListing = {
      ...current,
      hasOverlap,
      conflicts: new Set<string>(),
    };

    for (let currentActive of active) {
      const overlapsCurrent = isDateBetween(current, currentActive);

      if (overlapsCurrent) {
        newListing.conflicts.add(currentActive.dateId);

        const activeResult = result.get(currentActive.dateId);
        if (activeResult) {
          activeResult.conflicts.add(newListing.dateId);
          activeResult.hasOverlap = true;
        }
      }
    }

    let i = active.length - 1;
    while (i >= 0 && active[i].end > current.end) i--;
    active.splice(i + 1, 0, newListing);

    result.set(newListing.dateId, newListing);
  }

  return Array.from(result.values()).map(val => ({
    ...val,
    conflicts: Array.from(val.conflicts),
  }));
};
