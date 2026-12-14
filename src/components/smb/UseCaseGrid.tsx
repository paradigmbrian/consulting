import Link from "next/link";
import { workflows, workflowPath } from "../../data/workflows";
import "../startup/startup.css";
import "./smb.css";

/** The nine use cases, in the order of data/workflows.ts. Each card opens its page and demo. */
const UseCaseGrid = () => (
  <section id="use-cases" className="su-section su-anchor">
    <div className="container">
      <div className="su-inner">
        <p className="su-eyebrow">Use cases</p>
        <h2 className="su-title">What it looks like in practice</h2>
        <p className="su-lede">
          Each one has a working demo on a made-up business, so you can click through every step
          before you commit to anything.
        </p>
        <div className="aw-examples-grid su-body">
          {workflows.map((workflow) => {
            const Icon = workflow.icon;
            const inner = (
              <>
                <div className="aw-example-icon">
                  <Icon />
                </div>
                <h3 className="aw-example-title">{workflow.label}</h3>
                <p className="aw-example-description">{workflow.cardSummary}</p>
              </>
            );
            return workflow.published ? (
              <Link
                key={workflow.slug}
                href={workflowPath(workflow.slug)}
                className="aw-example-card aw-example-card-link"
              >
                {inner}
              </Link>
            ) : (
              <div key={workflow.slug} className="aw-example-card">
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default UseCaseGrid;
