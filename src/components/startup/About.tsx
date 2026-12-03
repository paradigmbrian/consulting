import { HiLightBulb } from "react-icons/hi";
import { CAPACITY } from "../../data/offers";
import { PROFILE_LINKS, SITE_SHORT_NAME, YEARS_AT_STARTUPS } from "../../data/site";
import "./startup.css";

const workItems: { lead: string; rest: string }[] = [
  { lead: "You talk to me.", rest: "Every call, review and message." },
  { lead: "Fixed scope and price.", rest: "You know the cost before we start." },
  { lead: "A plan you keep.", rest: "The roadmap is yours, whether or not I stay on." },
];

const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? "" : "s"}`;

/**
 * First person ("I") like the other startup sections, but with no name, no
 * photo and no career path, on purpose (Brian, 3 Dec 2026). The mark is the
 * header's logo. The career facts come from Brian's resume (2026), with every
 * company, product and vendor left out: add none of them back.
 */
const About = () => (
  <section id="about" className="su-section su-section-alt su-anchor">
    <div className="container">
      <div className="su-inner su-about">
        <div className="su-about-head">
          <div className="su-about-mark" role="img" aria-label={SITE_SHORT_NAME}>
            <HiLightBulb aria-hidden="true" />
          </div>
          <div className="su-about-heading">
            <p className="su-eyebrow">About</p>
            <h2 className="su-title su-about-name">AI strategy from an engineer who ships it</h2>
            <p className="su-about-role">
              {YEARS_AT_STARTUPS} years at startups. Shipping AI in production today.
            </p>
          </div>
        </div>
        <div className="su-about-text">
          <p>
            {SITE_SHORT_NAME} is a one-person AI practice. You work with me
            directly, not with an account manager or a junior team.
          </p>
          <p>
            I&apos;ve spent {YEARS_AT_STARTUPS} years building at
            venture-backed startups, from pre-seed through Series B, with a
            stretch inside an enterprise along the way. I build SaaS products
            end to end: the interface, the APIs, the data model and the cloud
            infrastructure under them.
          </p>
          <p>
            Today I do the job I sell. I&apos;m the fractional technical lead
            for a B2B software company, where I own the architecture and the
            roadmap. There I designed and shipped a customer-facing AI agent
            that answers from the product&apos;s own data and cites its sources.
          </p>
          <p>
            That work is why I know the parts founders skip: observability,
            cost tracking and alerting. My last build cut AI cost per question
            by 76%, with every call tracked to the cent.
          </p>
          <p>
            I consult about 10 hours a week, which is why the client list stays
            short: at most {plural(CAPACITY.retainers, "retainer client")} and{" "}
            {plural(CAPACITY.sprints, "Sprint")} at a time.
          </p>
        </div>
        <div className="su-about-links">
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
