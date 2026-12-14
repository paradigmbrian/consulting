import Link from "next/link";
import { featuredWorkflows, workflowDemoPath, workflowPath } from "../../data/workflows";
import "../startup/startup.css";
import "./smb.css";

/** The featured demos (data/workflows.ts): one row each, with a link to the demo and to its page. */
const DemoList = () => (
  <section id="demos" className="su-section su-anchor">
    <div className="container">
      <div className="su-inner">
        <p className="su-eyebrow">Demos</p>
        <h2 className="su-title">See it work before you commit</h2>
        <p className="su-lede">
          Two working demos, each on a made-up contractor. Click through every step.
        </p>
        <ul className="smb-demos su-body">
          {featuredWorkflows().map((workflow) => {
            const Icon = workflow.icon;
            return (
              <li key={workflow.slug} className="smb-demo">
                <span className="smb-demo-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div className="smb-demo-text">
                  <h3 className="smb-demo-title">{workflow.label}</h3>
                  <p>{workflow.cardSummary}</p>
                </div>
                <div className="smb-demo-links">
                  <Link href={workflowDemoPath(workflow.slug)} className="su-btn">
                    Try the demo
                  </Link>
                  <Link href={workflowPath(workflow.slug)} className="su-text-link">
                    How it works
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);

export default DemoList;
