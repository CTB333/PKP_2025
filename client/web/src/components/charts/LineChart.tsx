import React from "react";
import {
  Legend,
  Line,
  LineChart as LinedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DataKey } from "recharts/types/util/types";

type LineType<T extends object> = {
  dataKey: DataKey<keyof T>;
  color: string;
};

export type LineChartProps<T extends object> = {
  data: T[];
  lines: LineType<T>[];
  xAxis: DataKey<keyof T>;
};

export const LineChart = <T extends object>({
  data,
  lines,
  xAxis,
}: LineChartProps<T>) => {
  return (
    <ResponsiveContainer width={"100%"} height={"100%"}>
      <LinedChart data={data}>
        <YAxis />
        <XAxis dataKey={xAxis} />
        <Tooltip />
        <Legend />

        {lines.map((line) => (
          <Line
            key={line.dataKey as string}
            dataKey={line.dataKey}
            stroke={line.color}
            type="monotone"
          />
        ))}
      </LinedChart>
    </ResponsiveContainer>
  );
};
