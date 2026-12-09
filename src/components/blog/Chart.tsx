import ChartLazy from "./ChartLazy";
import { MAX_SERIES, type ChartRow } from "./chartTypes";

export interface ChartProps {
  type: "bar" | "line";
  data: ChartRow[];
  xKey: string;
  yKeys: string[];
  title: string;
  caption?: string;
}

/**
 * <Chart type="bar" data={[…]} xKey="month" yKeys={["cost"]} title="…" caption="…" />
 *
 * The title, the caption and a table of the numbers are in the page HTML, so
 * the chart reads without JavaScript and for a screen reader. The drawn chart
 * loads after them (see ChartLazy).
 */
const Chart = ({ type, data, xKey, yKeys, title, caption }: ChartProps) => {
  if (type !== "bar" && type !== "line") throw new Error(`<Chart>: type must be "bar" or "line", not "${type}"`);
  if (!title) throw new Error("<Chart>: title is required");
  if (!Array.isArray(data) || data.length === 0) throw new Error(`<Chart "${title}">: data is empty`);
  if (!Array.isArray(yKeys) || yKeys.length === 0 || yKeys.length > MAX_SERIES) {
    throw new Error(`<Chart "${title}">: yKeys needs 1 to ${MAX_SERIES} keys`);
  }
  for (const key of [xKey, ...yKeys]) {
    if (!(key in data[0])) throw new Error(`<Chart "${title}">: the data has no "${key}" key`);
  }

  return (
    <figure className="post-chart is-wide">
      <p className="post-chart-title">{title}</p>
      <div className="post-chart-plot">
        <ChartLazy type={type} data={data} xKey={xKey} yKeys={yKeys} title={title} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
      <details className="post-chart-data">
        <summary>Show the numbers</summary>
        <div className="post-table" tabIndex={0} role="region" aria-label={`Data for: ${title}`}>
          <table>
            <thead>
              <tr>
                <th scope="col">{xKey}</th>
                {yKeys.map((key) => (
                  <th scope="col" key={key}>
                    {key}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i}>
                  <th scope="row">{row[xKey]}</th>
                  {yKeys.map((key) => (
                    <td key={key}>{row[key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
};

export default Chart;
