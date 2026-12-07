import { sprint } from "../../data/offers";
import "./startup.css";

/**
 * Four figures under the home hero (Brian, 7 Dec 2026). The 76% is the case
 * study's own number (startup/CaseStudy.tsx): never name the company or product.
 * "1 business day" is the slower of the two retainer tiers (data/offers.ts).
 */
const facts: { value: string; label: string }[] = [
  { value: "76%", label: "lower AI cost per question on a shipped agent" },
  { value: `${sprint.days} days`, label: "from kickoff call to a board-ready plan" },
  { value: "100% refund", label: "if the roadmap isn't worth what you paid" },
  { value: "1 business day", label: "reply time on every retainer" },
];

const FactStrip = () => (
  <div className="su-facts-wrap">
    <div className="container">
      <ul className="su-facts">
        {facts.map((fact) => (
          <li key={fact.label}>
            <strong>{fact.value}</strong>
            {fact.label}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default FactStrip;
