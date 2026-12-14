import type { WorkflowProvider } from "../types";

const ResultsStep = ({ provider }: { provider: WorkflowProvider }) => {
  const results = provider.getResults();
  const tally = [
    { num: String(results.toolsSynced), label: "Tools kept in step" },
    { num: results.timeSaved, label: "Retyping saved in the month", hl: true },
    { num: results.fieldsMapped, label: "Fields copied per job" },
    { num: results.duplicatesPrevented, label: "Double customers flagged" },
  ];

  return (
    <div className="tts-step">
      <h3 className="tts-heading">A made-up month at Voltline: 64 jobs, typed once</h3>
      <p className="tts-sub">
        Each job the office enters goes into QuickBooks as the customer and a
        draft invoice. A customer that may already be on file waits for a person.
      </p>

      <div className="tts-tally">
        {tally.map((t) => (
          <div
            key={t.label}
            className={"tts-tally-item" + (t.hl ? " tts-tally-item-hl" : "")}
          >
            <span className="tts-tally-num">{t.num}</span>
            <span className="tts-tally-label">{t.label}</span>
          </div>
        ))}
      </div>

      <p className="tts-takeaway">{results.takeaway}</p>
    </div>
  );
};

export default ResultsStep;
