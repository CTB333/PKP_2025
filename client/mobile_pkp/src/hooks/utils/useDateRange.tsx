import React, {useEffect, useState} from 'react';
import {useModalState} from './useModalState';
import {hoursAhead, toBeginingOfDay, toEndOfDay} from '../../utils/dates';
import {IEvent} from '../../interfaces/event';
import {IEventDate} from '../../interfaces/dates';

export type UseDateRangeProps = {
  startDate?: number;
  endDate?: number;
};

const useDateRange = (props: UseDateRangeProps = {}) => {
  const {isModalOpen, openModal, closeModal} = useModalState();
  const [startDate, setStartDate] = useState(
    toBeginingOfDay(new Date(props.startDate ?? new Date())).getTime(),
  );
  const [endDate, setEndDate] = useState(
    props.endDate
      ? toEndOfDay(new Date(props.endDate ?? new Date())).getTime()
      : hoursAhead(
          24 * 7,
          toEndOfDay(new Date(props.startDate ?? new Date())),
        ).getTime(),
  );
  const [viewAll, setViewAll] = useState(
    props.startDate !== undefined || props.endDate !== undefined ? false : true,
  );

  const isInRange = (eventDate: IEventDate) => {
    if (eventDate.start >= startDate && eventDate.start <= endDate) return true;
    if (eventDate.end >= startDate && eventDate.end <= endDate) return true;
    return false;
  };

  const sortDates = (event: IEvent) =>
    event.dates.sort((a, b) => a.start - b.start);

  const filter = (event: IEvent) => {
    for (let date of sortDates(event)) {
      if (isInRange(date)) return true;
    }
    return false;
  };

  return {
    startDate,
    endDate,
    viewAll,
    isVisible: isModalOpen,
    isModalOpen,

    openModal,
    closeModal,
    onDismiss: closeModal,
    setStartDate,
    setEndDate,
    setViewAll,
    filter,
  };
};

export default useDateRange;
