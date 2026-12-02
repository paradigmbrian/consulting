import "./startup.css";

interface CaseStudyProps {
  alt?: boolean;
}

/**
 * The one piece of proof on the site. It is anonymous and carries no metrics on
 * purpose: nothing here may be invented. Add a name or a number only when the
 * company has agreed to it and the number has a source.
 */
const CaseStudy = ({ alt = false }: CaseStudyProps) => (
  <section className={alt ? "su-section su-section-alt" : "su-section"}>
    <div className="container">
      <div className="su-inner">
        <p className="wf-eyebrow su-title">Case study</p>
        <h2 className="su-title">An AI agent in a live product in about two weeks</h2>
        <div className="su-case su-body">
          <div>
            <h3>The situation</h3>
            <p>
              An early-stage startup wanted AI inside its existing product, not a
              chatbot beside it.
            </p>
          </div>
          <div>
            <h3>What I did</h3>
            <p>
              I started with a codebase and a data model I had never seen. I
              learned both, then built an agent that uses the product&apos;s own
              data as context.
            </p>
          </div>
          <div>
            <h3>The result</h3>
            <p>
              The context-aware agent shipped into the live product in about two
              weeks.
            </p>
          </div>
        </div>
        <p className="su-case-note">
          The company is not named, and I have no metrics I can publish.
        </p>
      </div>
    </div>
  </section>
);

export default CaseStudy;
