"use client";

import dynamic from "next/dynamic";
import type { ChartSpec } from "./chartTypes";

/**
 * The chart library sits in its own chunk. The browser asks for it only when a
 * post that has a <Chart> shows this component; no other page loads it.
 */
const ChartPlot = dynamic(() => import("./ChartPlot"), {
  ssr: false,
  loading: () => <p className="post-chart-loading">Loading chart…</p>,
});

const ChartLazy = (props: ChartSpec) => <ChartPlot {...props} />;

export default ChartLazy;
