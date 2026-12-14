import type { WorkflowProvider } from "../types";

const ResultsStep = ({ provider }: { provider: WorkflowProvider }) => {
  const results = provider.getResults();
  const tally = [
    { num: String(results.customersOnboarded), label: "New jobs welcomed" },
    {
      num: results.welcomeSent,
      label: "Welcome sent",
      hl: true,
    },
    {
      num: results.accessDetailsReceived,
      label: "Access details in before the visit",
    },
    { num: results.hoursSaved, label: "Office typing saved" },
  ];

  return (
    <div className="nco-step">
      <h3 className="nco-heading">
        Every new customer hears from you the day the job is agreed
      </h3>
      <p className="nco-sub">
        The approved welcome, the permit and access details, and the visit
        window the office set. A sample month for a made-up company.
      </p>

      <div className="nco-tally">
        {tally.map((t) => (
          <div
            key={t.label}
            className={"nco-tally-item" + (t.hl ? " nco-tally-item-hl" : "")}
          >
            <span className="nco-tally-num">{t.num}</span>
            <span className="nco-tally-label">{t.label}</span>
          </div>
        ))}
      </div>

      <p className="nco-takeaway">{results.takeaway}</p>
    </div>
  );
};

export default ResultsStep;
