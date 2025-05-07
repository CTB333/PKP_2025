import {addDays, addMinutes} from 'date-fns';
import {useEffect, useState} from 'react';
import {toNearestHour} from '../../utils/dates';
import {ICreateDate} from '../../interfaces/dates';
import useTimeoutEffect from '../utils/useTimeoutEffect';

type UseEventDateInputProps = {
  lastDate?: ICreateDate;
  date?: ICreateDate;
  index?: number;
  hidden?: boolean;

  onChange: (date: ICreateDate, index: number) => void;
};

const useEventDateInput = ({
  date,
  lastDate,
  index = 0,
  hidden,
  onChange,
}: UseEventDateInputProps) => {
  const startingDate = toNearestHour(new Date());
  const endingDate = addMinutes(startingDate, 15);

  const [hasChanged, setHasChanged] = useState(false);
  const [start, setStart] = useState(startingDate.getTime());
  const [end, setEnd] = useState(endingDate.getTime());

  useEffect(() => {
    if (hidden && hasChanged) {
      setHasChanged(false);
    }
  }, [hidden, hasChanged]);

  useTimeoutEffect(
    () => {
      if (hasChanged) return;
      setHasChanged(true);
    },
    [start, end],
    100,
  );

  useTimeoutEffect(
    () => {
      if (hasChanged || !date) return;
      setStart(date.start);
      setEnd(date.end);
    },
    [date?.start],
    100,
  );

  useTimeoutEffect(
    () => {
      if (hasChanged || hidden || !lastDate || date) return;
      setStart(addDays(new Date(lastDate.start), 1).getTime());
      setEnd(addDays(new Date(lastDate.end), 1).getTime());
    },
    [hidden],
    100,
  );

  useTimeoutEffect(
    () => {
      if (!hasChanged) return;
      onChange(
        {
          dateId: date?.dateId,
          start,
          end,
        },
        index,
      );
    },
    [start, end, hasChanged],
    100,
  );

  return {
    start,
    end,

    setStart,
    setEnd,
  };
};

export default useEventDateInput;
