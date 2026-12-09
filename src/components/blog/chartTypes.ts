export type ChartRow = Record<string, string | number>;

export interface ChartSpec {
  type: "bar" | "line";
  data: ChartRow[];
  /** The key in each row that names the x-axis category. */
  xKey: string;
  /** One or more keys to plot. At most four. */
  yKeys: string[];
  title: string;
}

/**
 * Series colours, in this fixed order (never cycled): --color-primary,
 * --color-warm, --color-success, --color-accent-2 from src/index.css. Recharts
 * needs plain values, so they are a hand copy. The order passed the dataviz
 * palette check for colour-blind separation; amber and sky are light on white,
 * which is why every chart has a legend and a data table.
 */
export const SERIES_COLORS = ["#2563eb", "#f59e0b", "#059669", "#0ea5e9"] as const;
export const MAX_SERIES = SERIES_COLORS.length;
