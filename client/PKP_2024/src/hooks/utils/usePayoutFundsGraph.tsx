import React, {useEffect, useState} from 'react';
import {IPayment} from '../../interfaces/payment';
import {GraphData} from '../../components/graphs/BarGraph';
import toString from '../../utils/toString';
import {ALLMONTHS} from '../../utils/dates';
import useEffectOnce from './useEffectOnce';

type UsePayoutFundsGraphProps = {
  allPayments: IPayment[];
};

const usePayoutFundsGraph = ({allPayments}: UsePayoutFundsGraphProps) => {
  const [allGraphData, setAllGraphData] = useState<GraphData[]>([]);
  const [page, setPage] = useState(1);

  const startDataAt = 4 * page - 4;
  const endDataAtLength = startDataAt + 4;
  const maxLength = allGraphData.length;

  const canAdd = endDataAtLength < maxLength;
  const canSub = page !== 1;
  const graphData = allGraphData.slice(startDataAt, endDataAtLength);

  useEffect(() => {
    createGraphData();
  }, [toString(allPayments)]);

  useEffectOnce(() => {
    setGraphToDate(new Date());
  });

  const setGraphToDate = (date: Date) => {
    const month = date.getMonth() + 1;
    const page =
      month % 4 === 0 ? Math.floor(month / 4) : Math.floor(month / 4) + 1;

    setPage(page);
  };

  const createGraphData = () => {
    const data: GraphData[] = Object.values(ALLMONTHS).map(val => ({
      label: val.shortName,
      value: 0,
    }));

    for (let payment of allPayments) {
      let createdOn = new Date(payment.createdOn);
      data[createdOn.getMonth()].value += payment.price;
    }

    setAllGraphData(data);
  };

  const addPage = () => {
    if (!canAdd) return;
    setPage(prev => prev + 1);
  };

  const subPage = () => {
    if (!canSub) return;
    setPage(prev => prev - 1);
  };

  return {
    graphData,
    canAdd,
    canSub,
    addPage,
    subPage,
  };
};

export default usePayoutFundsGraph;
