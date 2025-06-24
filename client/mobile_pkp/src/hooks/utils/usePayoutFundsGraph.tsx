import React, {useCallback, useEffect, useState} from 'react';
import {IPayment} from '../../interfaces/payment';
import {GraphData} from '../../components/graphs/BarGraph';
import toString, {capitalize} from '../../utils/toString';
import {ALLMONTHS} from '../../utils/dates';
import useEffectOnce from './useEffectOnce';
import Log from '../../utils/log';
import useTimeoutEffect from './useTimeoutEffect';

type UsePayoutFundsGraphProps = {
  allPayments: IPayment[];
};

const usePayoutFundsGraph = ({allPayments}: UsePayoutFundsGraphProps) => {
  const [today] = useState(new Date());

  const [allGraphData, setAllGraphData] = useState<number[][]>([]);
  const [graphData, setGraphData] = useState<number[][]>([]);
  const [graphLabels, setGraphLabels] = useState<string[]>([]);
  const [calcPage, setCalcPage] = useState(1);
  const [graphLoading, setGraphLoading] = useState(false);

  const todayIsAtIndex = Object.values(ALLMONTHS).findIndex(
    month => month.value === today.getMonth() + 1,
  );
  const maxPage = Math.floor(todayIsAtIndex / 4) + 1;
  const isUnderMaxPage = calcPage < maxPage;

  const startDataAt = 4 * calcPage - 4;
  const endDataAtLength = startDataAt + 4;
  const maxLength = allGraphData.length;

  const canAdd = isUnderMaxPage && endDataAtLength < maxLength;
  const canSub = calcPage !== 1;

  useEffect(() => {
    createGraphLabels(startDataAt, endDataAtLength);
    createGraphData(startDataAt, endDataAtLength);
  }, [toString(allPayments)]);

  useEffect(() => {
    updateGraphDataByPage(startDataAt, endDataAtLength);
  }, [calcPage]);

  useTimeoutEffect(
    () => {
      setGraphLoading(false);
    },
    [toString(graphData)],
    250,
  );

  useEffectOnce(() => {
    setGraphToDate(new Date());
  });

  const setGraphToDate = (date: Date) => {
    const month = date.getMonth() + 1;
    const newPage =
      month % 4 === 0 ? Math.floor(month / 4) : Math.floor(month / 4) + 1;

    setCalcPage(newPage);
  };

  const createGraphLabels = useCallback((start: number, end: number) => {
    setGraphLabels(
      Object.keys(ALLMONTHS)
        .slice(start, end)
        .map(key => capitalize(key)),
    );
  }, []);

  const updateGraphDataByPage = useCallback(
    (start: number, end: number) => {
      setGraphData(allGraphData.slice(start, end));
      createGraphLabels(start, end);
    },
    [toString(allGraphData), createGraphLabels],
  );

  const createAllData = useCallback(() => {
    let data = Object.keys(ALLMONTHS).map(key => [0, 0]);

    for (let payment of allPayments) {
      let createdOn = new Date(payment.createdOn);
      let i = createdOn.getMonth();

      const pastCollected = data[i][0];
      const pastAvailable = data[i][1];

      const newCollected = payment.collected
        ? pastCollected + payment.price
        : pastCollected;
      const newAvailable = payment.collected
        ? pastAvailable
        : pastAvailable + payment.price;

      data[i] = [newCollected, newAvailable];
    }

    return data;
  }, [toString(allPayments)]);

  const createGraphData = useCallback(
    (start: number, end: number) => {
      const data = createAllData();

      setGraphData(data.slice(start, end));
      setAllGraphData(data);
    },
    [createAllData],
  );

  const addPage = () => {
    if (!canAdd) return;
    // setGraphLoading(true);
    setCalcPage(prev => prev + 1);
  };

  const subPage = () => {
    if (!canSub) return;
    // setGraphLoading(true);
    setCalcPage(prev => prev - 1);
  };

  return {
    graphData,
    graphLabels,
    canAdd,
    canSub,
    graphLoading,
    addPage,
    subPage,
  };
};

export default usePayoutFundsGraph;
