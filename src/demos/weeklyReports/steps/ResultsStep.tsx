import type { WorkflowProvider } from "../types";

const ResultsStep = ({ provider }: { provider: WorkflowProvider }) => {
  const results = provider.getResults();
  const tally = [
    { num: String(results.reportsDelivered), label: "Reports delivered" },
    { num: results.avgReadTime, label: "Read time", hl: true },
    { num: String(results.actionsTaken), label: "Items marked to look at" },
    { num: results.toolsRead, label: "Tools read each week" },
  ];

  return (
    <div className="wr-step">
      <h3 className="wr-heading">
        Twelve Mondays: the numbers get read
      </h3>
      <p className="wr-sub">
        Each week becomes one short email with the calls, the jobs and the
        invoices. Example figures for a made-up shop.
      </p>

      <div className="wr-tally">
        {tally.map((t) => (
          <div
            key={t.label}
            className={"wr-tally-item" + (t.hl ? " wr-tally-item-hl" : "")}
          >
            <span className="wr-tally-num">{t.num}</span>
            <span className="wr-tally-label">{t.label}</span>
          </div>
        ))}
      </div>

      <p className="wr-takeaway">{results.takeaway}</p>
    </div>
  );
};

export default ResultsStep;
