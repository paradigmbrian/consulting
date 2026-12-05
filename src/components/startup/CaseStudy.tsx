import Highlight from "./Highlight";
import "./startup.css";

interface CaseStudyProps {
  /** Dark band (home) or light section (pages where a dark band follows). */
  tone?: "dark" | "light";
}

const steps: { title: string; body: string }[] = [
  {
    title: "The situation",
    body: "A B2B software company wanted managers to ask plain-English questions about their own project data, including the free-text comments where the real reasons live, instead of pulling spreadsheets and reading comments by hand.",
  },
  {
    title: "What I did",
    body: "I built a read-only AI agent on the product’s own data, with per-call cost tracking, request logging and a search index over the comments from the first production release.",
  },
  {
    title: "The result",
    body: "One caching change cut the cost per question by 76%. Because every call was tracked, the AI bill matched the provider’s invoice to the cent, and failed questions dropped to zero after the first month.",
  },
];

/** The Sprint's proof line links here. */
export const CASE_STUDY_ID = "case-study";

/**
 * The one piece of proof on the site. It is anonymous. Every number here comes
 * from Brian's own report on the project (his case-study draft of 3 Dec 2026):
 * add or change a number only when he gives it. Never name the company, the
 * product, its customers, the cloud vendor or the model.
 */
const CaseStudy = ({ tone = "dark" }: CaseStudyProps) => (
  <section
    id={CASE_STUDY_ID}
    className={
      tone === "dark" ? "su-section su-anchor su-band su-case-band" : "su-section su-anchor"
    }
  >
    <div className="container">
      <div className="su-inner">
        <p className="su-eyebrow">Case study</p>
        <h2 className="su-title">
          <Highlight
            text="Cut AI cost per question by 76%, with every call tracked to the cent"
            mark="76%"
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
          The company isn&rsquo;t named.
        </p>
      </div>
    </div>
  </section>
);

export default CaseStudy;
