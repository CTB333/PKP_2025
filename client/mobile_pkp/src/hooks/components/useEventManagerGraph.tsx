import React, {useCallback, useEffect, useState} from 'react';
import {IEvent} from '../../interfaces/event';
import {GraphData} from '../../components/graphs/BarGraph';
import {GraphButtonsProps} from '../../components/graphs/GraphButtons';
import {GraphSettingsModalProps} from '../../components/modals/EventManager/GraphSettingsModal';
import ArrayFunctions from '../../utils/arrays';
import {ALLDAYS, ALLMONTHS} from '../../utils/dates';
import {areApplicationsClosed, isEventOver} from '../../utils/event';
import useIsOpenArray from '../utils/useIsOpenArray';
import {useModalState} from '../utils/useModalState';
import toString from '../../utils/toString';
import {IEnlistable, IEnlistableService} from '../../interfaces/enlistable';
import {IPayment} from '../../interfaces/payment';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import useGetEventPayments from '../api/useGetEventPayments';
import useErrorSnack from '../snackbar/useErrorSnack';
import Log from '../../utils/log';

type UseEventManagerGraphProps = {
  event?: IEvent;
};

export enum XAxisType {
  Daily = 'Daily',
  Weekly = 'Weekly',
  Monthly = 'Monthly',
}

const DayLabels = Object.values(ALLDAYS).map(val => val.shortName);
export const WeekLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
export const MonthLabels = Object.values(ALLMONTHS).map(val => val.shortName);

const useEventManagerGraph = ({event}: UseEventManagerGraphProps) => {
  const today = new Date();
  const maxYear = today.getFullYear();
  const minYear = maxYear - 1;
  const maxMonth = today.getMonth();

  const [year, setYear] = useState(maxYear);
  const [month, setMonth] = useState(maxMonth);
  const [week, setWeek] = useState(0);
  const [isBarChart, toBarChart, toLineChart] = useIsOpenArray();
  const [xAxisType, setXAxisType] = useState<XAxisType>(XAxisType.Weekly);
  const [maxPages, setMaxPages] = useState(0);
  const [page, setPage] = useState(0);

  const [graphData, setGraphData] = useState<GraphData[]>(
    WeekLabels.map(label => ({label, value: 0})),
  );

  const {
    isModalOpen: graphSettingsOpen,
    openModal: openGraphSettings,
    closeModal: closeGraphSettings,
  } = useModalState();

  const {
    payments: eventPayments,
    loading: paymentsLoading,
    error,
    clearErr,
  } = useGetEventPayments({event, fireOnNavigate: true});
  useErrorSnack(error, clearErr);

  useEffect(() => {
    const graphLabels = aggregateEventData();
    getMaxPages(graphLabels);
  }, [isBarChart, xAxisType]);

  useTimeoutEffect(
    () => {
      const graphLabels = aggregateEventData();
      if (graphLabels.length !== 0) setGraphData(sliceGraphData(graphLabels));
    },
    [
      event?.lastUpdated,
      year,
      month,
      week,
      xAxisType,
      isBarChart,
      page,
      toString(eventPayments),
    ],
    100,
  );

  const getLabels = useCallback((xAxisType: XAxisType) => {
    let labels = [];
    switch (xAxisType) {
      case XAxisType.Daily:
        labels = DayLabels;
        break;
      case XAxisType.Weekly:
        labels = WeekLabels;
        break;
      default:
        labels = MonthLabels;
        break;
    }
    return labels.map(val => ({
      label: val,
      value: 0,
    }));
  }, []);

  const aggregateEventData = useCallback(() => {
    const graphLabels = getLabels(xAxisType);

    const getSearchLabel = (payment: IPayment) => {
      let searchingForLabel = '';

      const createdOn = new Date(payment.createdOn);

      if (createdOn.getFullYear() !== year) return searchingForLabel;

      let weekIndex = Math.min(
        Math.floor(createdOn.getDate() / 7),
        WeekLabels.length - 1,
      );

      switch (xAxisType) {
        case XAxisType.Monthly:
          searchingForLabel = MonthLabels[createdOn.getMonth()];
          break;
        case XAxisType.Weekly:
          if (createdOn.getMonth() !== month) break;

          searchingForLabel = WeekLabels[weekIndex];
          break;
        case XAxisType.Daily:
          if (createdOn.getMonth() !== month) break;
          if (weekIndex !== week) break;

          searchingForLabel = DayLabels[createdOn.getDay()];
          break;
        default:
          break;
      }
      return searchingForLabel;
    };

    eventPayments.forEach(payment => {
      let searchLabel = getSearchLabel(payment);
      const index = graphLabels.findIndex(val => val.label === searchLabel);

      if (index !== -1) {
        graphLabels[index].value += payment.price;
      } else if (searchLabel.length !== 0) {
        graphLabels.push({
          label: searchLabel,
          value: payment.price,
        });
      }
    });

    return graphLabels;
  }, [xAxisType, year, month, week, page, toString(eventPayments), getLabels]);

  const getMaxPages = useCallback(
    (allData: GraphData[]) => {
      let newMaxPages =
        isBarChart && xAxisType !== XAxisType.Weekly // Bar Chart Graph that is not on the weekly interval setting
          ? Math.floor(allData.length / 4)
          : 0;

      if (allData.length % 4 === 0 && newMaxPages > 0) newMaxPages -= 1;

      Log.space(`Max pages: ${newMaxPages}`);

      setMaxPages(newMaxPages);
      setPage(0);
    },
    [isBarChart, xAxisType],
  );

  const sliceGraphData = useCallback(
    (data: GraphData[]) => {
      return isBarChart ? data.slice(4 * page, 4 * (page + 1)) : data;
    },
    [page, isBarChart],
  );

  const getGraphButtonProps = useCallback((): GraphButtonsProps => {
    const getOnLeft = () => {
      const subPage = () => {
        setPage(prev => prev - 1);
      };
      const subWeek = () => {
        setPage(Math.max(maxPages, 0));
        setWeek(prev => {
          if (prev === 0) {
            subMonth();
            return 3; // Max weeks in a month is 4 but this should be index calculated
          }
          return prev - 1;
        });
      };
      const subMonth = () => {
        setPage(Math.max(maxPages, 0));
        setMonth(prev => {
          if (prev === 0) {
            setYear(prev => prev - 1);
            return MonthLabels.length - 1;
          }

          return prev - 1;
        });
      };
      const subYear = () => {
        setPage(Math.max(maxPages, 0));
        setYear(prev => prev - 1);
      };

      const isFirstMonth = month === 0;
      const isLastYear = year === minYear;
      const isFirstWeek = week === 0;

      if (page > 0) {
        return subPage;
      }

      if (
        xAxisType === XAxisType.Daily &&
        !(isLastYear && isFirstMonth && isFirstWeek)
      ) {
        return subWeek;
      }

      if (xAxisType === XAxisType.Weekly && (!isFirstMonth || !isLastYear))
        return subMonth;

      if (xAxisType === XAxisType.Monthly && !isLastYear) return subYear;

      return undefined;
    };

    const getOnRight = () => {
      const addPage = () => {
        setPage(prev => prev + 1);
      };
      const addWeek = () => {
        setPage(0);
        setWeek(prev => {
          if (prev === 3) {
            // Max weeks in a month is 4 but this should be index calculated
            addMonth();
            return 0;
          }
          return prev + 1;
        });
      };
      const addMonth = () => {
        setPage(0);
        setMonth(prev => {
          if (prev === MonthLabels.length - 1) {
            setYear(prev => prev + 1);
            return 0;
          }

          return prev + 1;
        });
      };
      const addYear = () => {
        setPage(0);
        setYear(prev => prev + 1);
      };

      // const isLastWeek = xAxisType === XAxisType.Daily && week === maxPages;

      const isMaxMonth = month === MonthLabels.length - 1;
      const isMaxYear = year === maxYear;
      const isMaxWeek = week === WeekLabels.length - 1;

      if (page < maxPages) return addPage;

      if (
        xAxisType === XAxisType.Daily &&
        !(isMaxYear && isMaxMonth && isMaxWeek)
      ) {
        return addWeek;
      }

      if (xAxisType === XAxisType.Weekly && !(isMaxYear && isMaxMonth)) {
        return addMonth;
      }

      if (xAxisType === XAxisType.Monthly && !isMaxYear) return addYear;

      return undefined;
    };

    let onLeft = getOnLeft();
    let onRight = getOnRight();

    let onSettings = openGraphSettings;
    let onBarChart = () => {
      toBarChart();
    };
    let onLineChart = () => {
      toLineChart();
    };

    return {
      isBarChart,
      onLeft,
      onRight,
      onBarChart,
      onLineChart,
      onSettings,
    };
  }, [
    isBarChart,
    xAxisType,
    page,
    maxPages,
    week,
    month,
    setPage,
    toLineChart,
  ]);

  const getGraphSettingProps = (): GraphSettingsModalProps => {
    return {
      isVisible: graphSettingsOpen,
      xAxisType,
      week,
      month: MonthLabels[month],
      setMonth: monthVal =>
        setMonth(MonthLabels.findIndex(val => val === monthVal)!),
      setWeek,
      onDismiss: closeGraphSettings,
      setXAxisType,
    };
  };

  return {
    paymentsLoading,

    xAxisType,
    isBarChart,
    data: graphData,
    year,
    month: Object.values(ALLMONTHS)[month]!.fullName,
    week,

    getGraphButtonProps,
    getGraphSettingProps,
  };
};

export default useEventManagerGraph;
