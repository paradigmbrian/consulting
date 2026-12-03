import Highlight from "./Highlight";
import "./startup.css";

interface CaseStudyProps {
  /** Dark band (home) or light section (pages where a dark band follows). */
  tone?: "dark" | "light";
}

const steps: { title: string; body: string }[] = [
  {
    title: "The situation",
    body: "An early-stage startup wanted AI inside its existing product, not a chatbot beside it.",
  },
  {
    title: "What I did",
    body: "I started with a codebase and a data model I had never seen. I learned both, then built an agent that uses the product's own data as context.",
  },
  {
    title: "The result",
    body: "The context-aware agent shipped into the live product in about two weeks.",
  },
];

/**
 * The one piece of proof on the site. It is anonymous and carries no metrics on
 * purpose: nothing here may be invented. Add a name or a number only when the
 * company has agreed to it and the number has a source.
 */
const CaseStudy = ({ tone = "dark" }: CaseStudyProps) => (
  <section className={tone === "dark" ? "su-section su-band su-case-band" : "su-section"}>
    <div className="container">
      <div className="su-inner">
        <p className="su-eyebrow">Case study</p>
        <h2 className="su-title">
          <Highlight
            text="An AI agent in a live product in about two weeks"
            mark="about two weeks"
          />
        </h2>
        <div className="su-case">
          {steps.map((step, i) => (
            <div key={step.title}>
              <span className="su-case-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
        <p className="su-case-note">
          The company is not named, and I have no metrics I can publish.
        </p>
      </div>
    </div>
  </section>
);

export default CaseStudy;
