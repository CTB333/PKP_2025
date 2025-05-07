import { useCallback, useEffect, useState } from "react";
import { IEvent, IPayment, PaymentStatus } from "../../../interfaces";
import { LineChartProps } from "../../../components";
import { timeBetween, toString } from "../../../utility";
import moment, { Moment } from "moment";
import { useTheme } from "@mui/material";
import { useGetEventPayments } from "../../utils";

type UseEventPaymentsChartProps = {
  event: IEvent;
  payments: IPayment[];
};

type ChartData = {
  payments: number;
  deposits: number;
};

type MonthChart = ChartData & {
  month: string;
};

type DayChart = ChartData & {
  day: string;
};

type Momen = {
  momen: Moment;
};

type MomentDayChart = DayChart & Momen;

type EventPaymentsChart = MonthChart | DayChart;

export const useEventPaymentsChart = ({
  event,
  payments,
}: UseEventPaymentsChartProps): LineChartProps<EventPaymentsChart> => {
  const theme = useTheme();

  const {
    payments: { all: allEventPayments },
    ids: { deposits: allDepositIds, vendor: allVendorPaymentIds },
  } = useGetEventPayments({ event, payments });
  const paidPayments = allEventPayments.filter(
    (payment) => payment.status === PaymentStatus.Paid
  );

  const [xAxis, setXAxis] = useState("");
  const [data, setData] = useState<EventPaymentsChart[]>([]);

  useEffect(() => {
    setData(createData(paidPayments, allDepositIds, allVendorPaymentIds));
  }, [toString(paidPayments)]);

  const fromatDayString = useCallback(
    (momentDate: Moment, long: boolean = false) => {
      return long
        ? `${momentDate.format("MMM")} ${momentDate.format("D")}`
        : `${momentDate.format("ddd")}`;
    },
    []
  );

  const fillEmptyDayData = useCallback((plottedData: MomentDayChart[]) => {
    let todayMoment = moment(new Date());

    let lastPlot: MomentDayChart =
      plottedData.length === 0
        ? {
            momen: todayMoment,
            day: fromatDayString(todayMoment, true),
            deposits: 0,
            payments: 0,
          }
        : plottedData[plottedData.length - 1];

    if (plottedData.length === 0) plottedData.push(lastPlot);

    let entriesToFill = 7 - plottedData.length;

    for (let i = 0; i < entriesToFill; i++) {
      let lastEntry = plottedData[plottedData.length - 1];
      let momen = moment(lastEntry.momen).add(1, "d");

      let data: MomentDayChart = {
        momen,
        day: fromatDayString(momen, i === entriesToFill - 1),
        deposits: 0,
        payments: 0,
      };

      plottedData.push(data);
    }
  }, []);

  // TODO fill empty months data
  const createMonthsData = useCallback(
    (
      allPayments: IPayment[],
      depositIds: string[],
      paymentIds: string[]
    ): MonthChart[] => {
      let chartData: (MonthChart & Momen)[] = [];

      let preChartData = allPayments.map((payment) => {
        let createdOn = new Date(payment.createdOn);
        const momen = moment(createdOn);
        return {
          momen,
          monthString: `${momen.format("MMM")} ${momen.format("YYYY")}`,
          month: momen.format("MMM"),
          paymentId: payment.paymentId,
          amount: payment.price, // Only want to know about money to organizer not including fees
        };
      });

      let monthsVisited: string[] = [];

      for (let dataPoint of preChartData) {
        if (monthsVisited.includes(dataPoint.monthString)) continue;

        let deposits = preChartData
          .filter(
            (dp) =>
              depositIds.includes(dp.paymentId) &&
              dataPoint.monthString === dp.monthString
          )
          .map((dp) => dp.amount)
          .reduce((prev, dp) => prev + dp, 0);
        let payments = preChartData
          .filter(
            (dp) =>
              paymentIds.includes(dp.paymentId) &&
              dataPoint.monthString === dp.monthString
          )
          .map((dp) => dp.amount)
          .reduce((prev, dp) => prev + dp, 0);

        const isInDifferentYear =
          chartData.length === 0
            ? true
            : dataPoint.momen.year() !==
              chartData[chartData.length - 1].momen.year();

        let month = isInDifferentYear ? dataPoint.monthString : dataPoint.month;

        let data = {
          momen: dataPoint.momen,
          month,
          deposits,
          payments,
        };

        monthsVisited.push(dataPoint.monthString);
        chartData.push(data);
      }

      setXAxis("month");
      return chartData.map((dp) => ({
        month: dp.month,
        deposits: dp.deposits,
        payments: dp.payments,
      }));
    },
    []
  );

  const createDaysData = useCallback(
    (
      allPayments: IPayment[],
      depositIds: string[],
      paymentIds: string[]
    ): DayChart[] => {
      let chartData: MomentDayChart[] = [];

      let preChartData = allPayments.map((payment) => {
        let createdOn = new Date(payment.createdOn);
        return {
          momen: moment(createdOn),
          dateString: createdOn.toLocaleDateString(),
          paymentId: payment.paymentId,
          amount: payment.price, // Only want to know about money to organizer not including fees
        };
      });

      let dateStringsVisited: string[] = [];

      for (let dataPoint of preChartData) {
        if (dateStringsVisited.includes(dataPoint.dateString)) continue;

        let deposits = preChartData
          .filter(
            (dp) =>
              depositIds.includes(dp.paymentId) &&
              dataPoint.dateString === dp.dateString
          )
          .map((dp) => dp.amount)
          .reduce((prev, dp) => prev + dp, 0);
        let payments = preChartData
          .filter(
            (dp) =>
              paymentIds.includes(dp.paymentId) &&
              dataPoint.dateString === dp.dateString
          )
          .map((dp) => dp.amount)
          .reduce((prev, dp) => prev + dp, 0);

        const isFirstOrLast =
          allPayments[0].paymentId === dataPoint.paymentId ||
          allPayments[allPayments.length - 1].paymentId === dataPoint.paymentId;

        const isLastMoreThanSevenDays =
          chartData.length === 0
            ? true
            : chartData[chartData.length - 1].momen.diff(
                dataPoint.momen,
                "days"
              ) > 7;

        let day = fromatDayString(
          dataPoint.momen,
          isFirstOrLast || isLastMoreThanSevenDays
        );

        let data: MomentDayChart = {
          momen: dataPoint.momen,
          day,
          deposits,
          payments,
        };

        chartData.push(data);
        dateStringsVisited.push(dataPoint.dateString);
      }

      if (chartData.length < 7) fillEmptyDayData(chartData);

      setXAxis("day");
      return chartData.map((dp) => ({
        day: dp.day,
        deposits: dp.deposits,
        payments: dp.payments,
      }));
    },
    []
  );

  const createData = useCallback(
    (
      payments: IPayment[],
      depositIds: string[],
      paymentIds: string[]
    ): EventPaymentsChart[] => {
      const paymentsSortedByDate = payments.sort(
        (a, b) => a.createdOn - b.createdOn
      );

      if (paymentsSortedByDate.length === 0)
        return createDaysData(paymentsSortedByDate, depositIds, paymentIds);

      let firstPayment = paymentsSortedByDate[0];
      let lastPayment = paymentsSortedByDate[paymentsSortedByDate.length - 1];

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      let [_, monthsBetween, yearsBetween] = timeBetween(
        new Date(firstPayment.createdOn),
        new Date(lastPayment.createdOn)
      );

      if (monthsBetween !== 0)
        return createMonthsData(paymentsSortedByDate, depositIds, paymentIds);

      return createDaysData(paymentsSortedByDate, depositIds, paymentIds);
    },
    []
  );

  return {
    data,
    lines: [
      { dataKey: "deposits", color: theme.palette.secondary.main },
      { dataKey: "payments", color: theme.palette.primary.main },
    ],
    xAxis,
  };
};
