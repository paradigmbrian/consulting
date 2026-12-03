import { HiLightBulb } from "react-icons/hi";
import { CAPACITY } from "../../data/offers";
import { OWNER_NAME, PROFILE_LINKS, SITE_SHORT_NAME, YEARS_AT_STARTUPS } from "../../data/site";
import "./startup.css";

/** No job title and no employer, on purpose. */
const roles = ["Early engineer", "Tech lead", "AI in production"];

const workItems: { lead: string; rest: string }[] = [
  { lead: "You talk to me.", rest: "Every call, review and message." },
  { lead: "Fixed scope and price.", rest: "You know the cost before we start." },
  { lead: "A plan you keep.", rest: "The roadmap is yours, whether or not I stay on." },
];

const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? "" : "s"}`;

/**
 * No photo of Brian, on purpose (3 Dec 2026): the mark is the header's logo.
 * The section leads with how the work goes, not with who he looks like.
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
          <h2 className="su-title su-about-name">
            {SITE_SHORT_NAME} is {OWNER_NAME}
          </h2>
          <p className="su-about-role">
            {YEARS_AT_STARTUPS} years at startups. Shipping AI in production today.
          </p>
          <ol className="su-roles" aria-label="Career path">
            {roles.map((role) => (
              <li key={role}>
                <span>{role}</span>
              </li>
            ))}
          </ol>
          <p>
            {SITE_SHORT_NAME} is a one-person AI practice. You work with me
            directly, not with an account manager or a junior team. I&apos;ve
            spent {YEARS_AT_STARTUPS} years at startups, from pre-seed through
            Series B and into enterprise, as an early engineer, a tech lead, and
            now building AI systems in production.
          </p>
          <p>
            I know the parts founders skip: observability, cost tracking and
            alerting. My last build cut AI cost per question by 76%, with every
            call tracked to the cent.
          </p>
          <p>
            I consult about 10 hours a week, which is why the client list stays
            short: at most {plural(CAPACITY.retainers, "retainer client")} and{" "}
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
