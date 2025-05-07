import React, {useEffect, useState} from 'react';
import toString, {dateToLocalTimeString} from '../../utils/toString';

type IncludeTimes =
  | 'years'
  | 'months'
  | 'weeks'
  | 'days'
  | 'hours'
  | 'minutes'
  | 'seconds'
  | 'ms';

export type UseTimeCountdown = {
  endDate: number;

  include?: (IncludeTimes | 'all')[];
  includeTimeNames?: boolean;
  dontInclude?: IncludeTimes[];
  dontIncludeZeros?: boolean;

  zeroDayOptions?: {
    singleOnly?: boolean;
    includeTimeNames?: boolean;

    hours?: boolean;
    minutes?: boolean;
    sec?: boolean;
    ms?: boolean;
  };
};

const useTimeCountdown = (props: UseTimeCountdown) => {
  const {
    endDate,
    include,
    includeTimeNames,
    dontInclude,
    dontIncludeZeros,

    zeroDayOptions = {singleOnly: true},
  } = props;
  const endDateString = dateToLocalTimeString(new Date(endDate));
  const today = new Date();
  const todayString = dateToLocalTimeString(today);

  const [txt, setTxt] = useState('');

  useEffect(() => {
    updateText();
  }, [toString(props)]);

  const timeBetween = () => {
    const now = today.getTime();

    const ms = endDate - now;
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(weeks / 4);
    const years = Math.floor(months / 12);

    return {
      years,
      months,
      weeks,
      days,
      hours,
      minutes,
      seconds,
      ms,
    };
  };

  const isZero = (val: number) => val === 0;
  const isPlural = (val: number) => (val > 1 ? 's' : '');

  const getEnding = (useNames: boolean = false, number: number, name: string) =>
    !useNames ? ':' : ` ${name}${isPlural(number)} `;

  const getSingleDayTxt = () => {
    const times = timeBetween();

    if (!zeroDayOptions.singleOnly) {
      let txt = ``;

      if (zeroDayOptions.hours)
        txt += `${times.hours}${getEnding(
          zeroDayOptions.includeTimeNames,
          times.hours,
          'hour',
        )}`;
      if (zeroDayOptions.minutes)
        txt += `${times.minutes}${getEnding(
          zeroDayOptions.includeTimeNames,
          times.minutes,
          'minute',
        )}`;
      if (zeroDayOptions.sec)
        txt += `${times.seconds}${getEnding(
          zeroDayOptions.includeTimeNames,
          times.seconds,
          'second',
        )}`;
      if (zeroDayOptions.ms)
        txt += `${times.ms}${getEnding(
          zeroDayOptions.includeTimeNames,
          times.ms,
          'ms',
        )}`;

      txt =
        txt.length > 1
          ? zeroDayOptions.includeTimeNames
            ? txt.trim()
            : txt.slice(0, txt.length - 1)
          : '';

      return txt;
    }

    if (!isZero(times.hours))
      return `${times.hours} hour${isPlural(times.hours)}`;
    if (!isZero(times.minutes))
      return `${times.minutes} minute${isPlural(times.minutes)}`;
    if (!isZero(times.seconds))
      return `${times.seconds} second${isPlural(times.seconds)}`;
    if (!isZero(times.ms))
      return `${times.ms} millisecond${isPlural(times.ms)}`;

    return `${times.ms}`;
  };

  const getIncludeTxt = () => {
    if (!include) return ``;
    let times = timeBetween();
    let txt = ``;

    for (let key in times) {
      if (include.includes(key as IncludeTimes) || include.includes('all')) {
        const value = times[key as keyof typeof times];

        if (dontInclude && dontInclude.includes(key as IncludeTimes)) {
          console.log(`Not Including: ${key}`);
          continue;
        }

        if (dontIncludeZeros && isZero(value)) continue;

        txt += value + getEnding(includeTimeNames, value, key);
      }
    }

    txt =
      txt.length > 1
        ? includeTimeNames
          ? txt.trim()
          : txt.slice(0, txt.length - 1)
        : txt;

    return txt;
  };

  const updateText = () => {
    const times = timeBetween();

    if (include) return setTxt(getIncludeTxt());

    if (!isZero(times.years))
      return setTxt(`${times.years} year${isPlural(times.years)}`);
    if (!isZero(times.months))
      return setTxt(`${times.months} month${isPlural(times.months)}`);
    if (!isZero(times.weeks))
      return setTxt(`${times.weeks} week${isPlural(times.weeks)}`);
    if (!isZero(times.days))
      return setTxt(`${times.days} day${isPlural(times.days)}`);

    setTxt(getSingleDayTxt());
  };

  return {
    txt,
  };
};

export default useTimeCountdown;
