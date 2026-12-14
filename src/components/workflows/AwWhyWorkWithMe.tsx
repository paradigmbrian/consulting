import "./AwWhyWorkWithMe.css";

const reasons: string[] = [
  "10 years of professional software engineering",
  "Real, robust engineering, not brittle no-code that breaks",
  "Built on the tools you already use",
  "Fixed scope, agreed up front, with no surprise bills",
];

interface AwWhyWorkWithMeProps {
  as?: "section" | "bare";
}

const AwWhyWorkWithMe = ({ as = "section" }: AwWhyWorkWithMeProps) => {
  const content = (
    <div className="section-content">
      <h2 className="section-title">Why work with us</h2>
      <ul className="aw-why-list">
        {reasons.map((reason) => (
          <li key={reason} className="aw-why-item">
            {reason}
          </li>
        ))}
      </ul>
    </div>
  );

  if (as === "bare") {
    return content;
  }

  return (
    <section className="aw-why">
      <div className="container">{content}</div>
    </section>
  );
};

export default AwWhyWorkWithMe;
