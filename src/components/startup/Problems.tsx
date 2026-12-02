import "./startup.css";

const problems: { title: string; body: string }[] = [
  {
    title: "No plan",
    body: "AI tools and experiments pile up. Nobody can say which ones matter to the business.",
  },
  {
    title: "No time to keep up",
    body: "New models and tools ship every week. Your team can't sort signal from hype and still ship product.",
  },
  {
    title: "A bill with no return attached",
    body: "Usage and cost go up every month. Nobody can say what you get back.",
  },
  {
    title: "Flying blind in production",
    body: "No telemetry or alerts on your AI features, so you hear about problems from customers.",
  },
];

const Problems = () => (
  <section className="su-section su-section-alt">
    <div className="container">
      <div className="su-inner">
        <h2 className="su-title">Sound familiar?</h2>
        <ul className="su-problems su-body">
          {problems.map((problem) => (
            <li key={problem.title} className="su-problem">
              <h3>{problem.title}</h3>
              <p>{problem.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Problems;
