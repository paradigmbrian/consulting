import { OWNER_NAME } from "../../data/site";
import "./startup.css";

const initials = OWNER_NAME.split(" ")
  .map((part) => part[0])
  .join("");

const About = () => (
  <section id="about" className="su-section su-section-alt su-anchor">
    <div className="container">
      <div className="su-inner-narrow su-about">
        {/* TODO(brian): replace this placeholder with a real photo. */}
        <div className="su-about-photo" role="img" aria-label={`${OWNER_NAME} (photo to come)`}>
          {initials}
        </div>
        <div className="su-prose">
          <p className="wf-eyebrow">About</p>
          <h2 className="su-about-name">I&apos;m {OWNER_NAME}</h2>
          <p className="su-about-role">10 years at startups. Shipping AI in production today.</p>
          <p>
            I ship AI in production every day. I&apos;ve spent 10 years at
            startups, from pre-seed through Series B and into enterprise, as an
            early engineer, a tech lead, and now building AI systems in production.
          </p>
          <p>
            I know the parts founders skip: observability, cost tracking and
            alerting. I consult about 10 hours a week, which is why the client
            list stays short.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default About;
