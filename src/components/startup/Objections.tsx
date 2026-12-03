import { objections } from "../../data/objections";
import "./startup.css";

const Objections = () => (
  <section className="su-section su-section-alt">
    <div className="container">
      <div className="su-inner su-objections-inner">
        <h2 className="su-title">Questions founders ask</h2>
        <div className="su-faq">
          {objections.map((item) => (
            <details key={item.q} className="su-faq-item">
              <summary className="su-faq-q">&ldquo;{item.q}&rdquo;</summary>
              <p className="su-faq-a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Objections;
