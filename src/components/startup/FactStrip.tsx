import { CAPACITY, sprint } from "../../data/offers";
import { YEARS_AT_STARTUPS } from "../../data/site";
import "./startup.css";

const plural = (count: number, word: string): string =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

/** Four figures under the home hero. Each one comes from data/. */
const facts: { value: string; label: string }[] = [
  { value: `${YEARS_AT_STARTUPS} years`, label: "at startups, pre-seed through Series B" },
  { value: `${sprint.days} days`, label: "from kickoff call to a board-ready plan" },
  { value: plural(CAPACITY.retainers, "client"), label: "on retainer at most" },
  { value: plural(CAPACITY.sprints, "sprint"), label: "at a time" },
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
