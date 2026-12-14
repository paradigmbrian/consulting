import { FaBolt } from "react-icons/fa";
import type { WorkflowProvider } from "../types";

const IntakeStep = ({ provider }: { provider: WorkflowProvider }) => {
  const business = provider.getBusiness();
  const job = provider.getJob();
  const tools = provider.getTools();

  const fields = [
    { label: "Customer", value: job.customer },
    { label: "Address", value: job.address },
    { label: "Work", value: job.service },
    { label: "Price (set by the office)", value: job.price },
    { label: "Date", value: job.date },
    { label: "Phone", value: job.phone },
  ];

  return (
    <div className="tts-step">
      <h3 className="tts-heading">One job, typed in twice</h3>
      <p className="tts-sub">
        Dana in the office at {business.name} just entered this job in Housecall
        Pro. The same customer and the same price also have to go into
        QuickBooks. Today she types them a second time.
      </p>

      <div className="tts-intake">
        <div className="tts-intake-head">
          <FaBolt className="tts-intake-icon" aria-hidden="true" />
          <span className="tts-intake-title">New job</span>
          <span className="tts-intake-source">entered in Housecall Pro</span>
        </div>
        <dl className="tts-fields">
          {fields.map((f) => (
            <div key={f.label} className="tts-field">
              <dt className="tts-field-label">{f.label}</dt>
              <dd className="tts-field-value">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="tts-flow-label">Also needed in the books</p>
      <div className="tts-tools">
        {tools.map((t) => (
          <div key={t.name} className="tts-tool-chip">
            <span className="tts-tool-name">{t.name}</span>
            <span className="tts-tool-kind">{t.kind}</span>
          </div>
        ))}
      </div>

      <p className="tts-note">
        Two tools that do not talk to each other. That is where the retyping
        and the double customers come from. A shop on Jobber has the same gap.
      </p>
    </div>
  );
};

export default IntakeStep;
