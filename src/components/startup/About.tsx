import { HiLightBulb } from "react-icons/hi";
import { CAPACITY } from "../../data/offers";
import { PROFILE_LINKS, SITE_SHORT_NAME, YEARS_AT_STARTUPS } from "../../data/site";
import "./startup.css";

const workItems: { lead: string; rest: string }[] = [
  { lead: "You talk to the engineer.", rest: "Every call, review and message." },
  { lead: "Fixed scope and price.", rest: "You know the cost before we start." },
  { lead: "A plan you keep.", rest: "The roadmap is yours, whether or not we stay on." },
];

const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? "" : "s"}`;

/**
 * The company speaks here ("we"), on purpose (Brian, 3 Dec 2026): no name, no
 * photo, no "I" and no personal career path. The mark is the header's logo.
 */
const About = () => (
  <section id="about" className="su-section su-section-alt su-anchor">
    <div className="container">
      <div className="su-inner su-about">
        <div className="su-about-mark" role="img" aria-label={SITE_SHORT_NAME}>
          <HiLightBulb aria-hidden="true" />
        </div>
        <div className="su-about-text">
          <p className="su-eyebrow">About</p>
          <h2 className="su-title su-about-name">A one-engineer AI practice</h2>
          <p className="su-about-role">
            {YEARS_AT_STARTUPS} years at startups. Shipping AI in production today.
          </p>
          <p>
            At {SITE_SHORT_NAME} you work directly with the engineer who does
            the work, not with an account manager or a junior team. The practice
            is built on {YEARS_AT_STARTUPS} years at startups, from pre-seed
            through Series B and into enterprise, and on AI systems that run in
            production today.
          </p>
          <p>
            We know the parts founders skip: observability, cost tracking and
            alerting. Our last build cut AI cost per question by 76%, with every
            call tracked to the cent.
          </p>
          <p>
            Consulting is capped at about 10 hours a week, which is why the
            client list stays short: at most{" "}
            {plural(CAPACITY.retainers, "retainer client")} and{" "}
            {plural(CAPACITY.sprints, "Sprint")} at a time.
          </p>
          <ul className="su-profiles" aria-label={`${SITE_SHORT_NAME} profiles`}>
            {PROFILE_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="su-work-wrap">
          <h3 className="su-work-title">How we&rsquo;d work together</h3>
          <ul className="su-work">
            {workItems.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.rest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default About;
