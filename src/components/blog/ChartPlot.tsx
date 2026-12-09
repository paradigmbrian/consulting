"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SERIES_COLORS, type ChartSpec } from "./chartTypes";

// Hand copies of --color-text, --color-text-light and --color-border.
const INK = "#0f172a";
const MUTED = "#566072";
const GRID = "#e3e8ef";

const tick = { fill: MUTED, fontSize: 12 };
const tooltip = {
  contentStyle: {
    border: `1px solid ${GRID}`,
    borderRadius: 10,
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.10)",
    fontSize: 13,
  },
  labelStyle: { color: INK, fontWeight: 600 },
  itemStyle: { color: INK },
};

const ChartPlot = ({ type, data, xKey, yKeys, title }: ChartSpec) => {
  const margin = { top: 8, right: 12, bottom: 0, left: -8 };
  const frame = (
    <>
      <CartesianGrid stroke={GRID} vertical={false} />
      <XAxis dataKey={xKey} tick={tick} tickLine={false} axisLine={{ stroke: GRID }} />
      <YAxis tick={tick} tickLine={false} axisLine={false} width={48} />
      <Tooltip {...tooltip} cursor={type === "bar" ? { fill: "rgba(37, 99, 235, 0.04)" } : { stroke: GRID }} />
      {/* Legend text stays in the text colour; the swatch carries the series colour.
          The order is the order of yKeys, not alphabetical. */}
      {yKeys.length > 1 && (
        <Legend
          iconType={type === "bar" ? "square" : "plainline"}
          itemSorter={null}
          formatter={(value) => <span style={{ color: INK }}>{value}</span>}
          wrapperStyle={{ fontSize: 13 }}
        />
      )}
    </>
  );

  return (
    <ResponsiveContainer width="100%" height="100%">
      {type === "bar" ? (
        <BarChart data={data} margin={margin} title={title} barCategoryGap="24%" barGap={2}>
          {frame}
          {yKeys.map((key, i) => (
            <Bar key={key} dataKey={key} fill={SERIES_COLORS[i]} radius={[4, 4, 0, 0]} maxBarSize={36} />
          ))}
        </BarChart>
      ) : (
        <LineChart data={data} margin={margin} title={title}>
          {frame}
          {yKeys.map((key, i) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={SERIES_COLORS[i]}
              strokeWidth={2}
              dot={{ r: 3, fill: SERIES_COLORS[i], stroke: "#ffffff", strokeWidth: 2 }}
              activeDot={{ r: 5 }}
            />
          ))}
        </LineChart>
      )}
    </ResponsiveContainer>
  );
};

export default ChartPlot;
