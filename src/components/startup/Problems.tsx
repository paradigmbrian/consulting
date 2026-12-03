import type { ReactNode } from "react";
import { FaClock, FaEyeSlash, FaMap, FaReceipt } from "react-icons/fa";
import IconCard from "./IconCard";
import "./startup.css";

const problems: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "No plan",
    body: "AI tools and experiments pile up. Nobody can say which ones matter to the business.",
    icon: <FaMap />,
  },
  {
    title: "No time to keep up",
    body: "New models and tools ship every week. Your team can't sort signal from hype and still ship product.",
    icon: <FaClock />,
  },
  {
    title: "A bill with no return attached",
    body: "Usage and cost go up every month. Nobody can say what you get back.",
    icon: <FaReceipt />,
  },
  {
    title: "Flying blind in production",
    body: "No telemetry or alerts on your AI features, so you hear about problems from customers.",
    icon: <FaEyeSlash />,
  },
];

const Problems = () => (
  <section className="su-section su-section-alt">
    <div className="container">
      <div className="su-inner">
        <h2 className="su-title">Sound familiar?</h2>
        <ul className="su-problems su-cards su-body">
          {problems.map((problem, i) => (
            <IconCard key={problem.title} icon={problem.icon} index={i} title={problem.title}>
              {problem.body}
            </IconCard>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Problems;
