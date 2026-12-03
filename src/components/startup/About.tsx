import { OWNER_NAME } from "../../data/site";
import "./startup.css";

const initials = OWNER_NAME.split(" ")
  .map((part) => part[0])
  .join("");

/** No job title and no employer, on purpose. */
const roles = ["Early engineer", "Tech lead", "AI in production"];

const About = () => (
  <section id="about" className="su-section su-section-alt su-anchor">
    <div className="container">
      <div className="su-inner su-about">
        <div className="su-about-photo-wrap">
          {/* TODO(brian): replace this placeholder with a real photo (4:5 portrait). */}
          <div className="su-about-photo" role="img" aria-label={`${OWNER_NAME} (photo to come)`}>
            {initials}
          </div>
        </div>
        <div className="su-about-text">
          <p className="su-eyebrow">About</p>
          <h2 className="su-title su-about-name">I&apos;m {OWNER_NAME}</h2>
          <p className="su-about-role">10 years at startups. Shipping AI in production today.</p>
          <ol className="su-roles" aria-label="Career path">
            {roles.map((role) => (
              <li key={role}>
                <span>{role}</span>
              </li>
            ))}
          </ol>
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
