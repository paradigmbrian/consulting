import type { WorkflowProvider } from "../types";

const DataStep = ({ provider }: { provider: WorkflowProvider }) => {
  const business = provider.getBusiness();
  const raw = provider.getRawData();

  return (
    <div className="wr-step">
      <h3 className="wr-heading">
        Sunday night: last week's numbers sit in three tools
      </h3>
      <p className="wr-sub">
        {business.name} was on jobs all week. The calls are in the phone
        system. The jobs are in the job software. The invoices are in the
        invoicing tool. Nobody has time to open all three and add them up.
      </p>

      <div className="wr-rawgrid">
        {raw.map((m) => (
          <div key={m.label} className="wr-chip">
            <span className="wr-chip-source">{m.source}</span>
            <span className="wr-chip-value">{m.value}</span>
            <span className="wr-chip-label">{m.label}</span>
          </div>
        ))}
      </div>

      <p className="wr-note">
        Every number here is already in a tool the shop pays for. It just
        never gets read in one place.
      </p>
    </div>
  );
};

export default DataStep;
