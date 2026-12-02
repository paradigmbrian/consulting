import { objections } from "../../data/objections";
import "../shared-sections.css";

const Objections = () => (
  <section className="wf-faq">
    <div className="container">
      <div className="section-content">
        <h2 className="section-title">Questions founders ask</h2>
        <div className="wf-faq-list">
          {objections.map((item) => (
            <details key={item.q} className="wf-faq-item">
              <summary className="wf-faq-question">&ldquo;{item.q}&rdquo;</summary>
              <p className="wf-faq-answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Objections;
